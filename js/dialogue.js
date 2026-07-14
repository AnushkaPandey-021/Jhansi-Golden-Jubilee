// =======================================
// DIALOGUE SYSTEM
// =======================================

let dialogueOverlay;
let dialogueBackground;
let dialogueTitle;
let dialogueText;
let dialogueCloseZone;
let dialogueMaskGraphics;
let dialogueDebugGraphics;

let dialogueOpen = false;

let messageContainer;
let dialogueMask;

let scrollOffset = 0;
let maxScroll = 0;
let touchStartY = 0;
let isDragging = false;

// Track read messages
let readMessages = {};
let messagesRead = 0;

// =======================================
// DIALOGUE LAYOUT
// =======================================

let MASK_X;
let MASK_Y;

let MASK_WIDTH;
let MASK_HEIGHT;

let dialogX;
let dialogY;
let dialogWidth;
let dialogHeight;
let dialogScale;

const TEXT_PADDING_X = 1;
const TEXT_PADDING_Y = 14;

// Both the speaker name and message body use a plain system sans —
// these are heartfelt notes read by people in their 50s on phones, so
// legibility beats aesthetic. System fonts are available synchronously
// (no @font-face load/re-measure step needed).
const BODY_FONT = 'Verdana, Geneva, sans-serif';

// Mobile-safety clamps so the box never exceeds the viewport.
// Chosen so that on typical desktop widths/heights the clamp
// never binds and dialogScale still resolves to 0.66 (a slight
// bump from 0.60 — there was headroom on desktop, and the
// viewport-fit term below still caps it on any narrower window).
const DIALOGUE_MARGIN = 16;             // px of horizontal breathing room per side
const DIALOGUE_MAX_HEIGHT_RATIO = 0.45; // cap box height at 45% of viewport height
const DIALOGUE_BOTTOM_MARGIN = 46;      // tuned so desktop dialogY == cam.height - 130

// Toggle to visualize the close-button hit zone during QA — flip to
// false once verified on a real device.
const DEBUG_HITZONE = false;

// The "X" close icon is baked into dialogue_box.png artwork (no separate
// glyph object exists), so its position can't be read from a game-object's
// bounds. Measured directly from the source texture instead: native size
// 735x416, X glyph bounding box (670,29)-(702,65) -> center (686,47),
// image center (367.5,208). Expressed as fractions of the background's
// *actual* rendered size (displayWidth/displayHeight) rather than the
// dialogWidth/dialogHeight constants below (a stale 630x280 design size
// that doesn't match the real 735x416 asset) — that mismatch is what
// caused the hit zone to drift left of the visible X.
const CLOSE_GLYPH_OFFSET_X_FRACTION = (686 - 367.5) / 735;  // ~0.4333
const CLOSE_GLYPH_OFFSET_Y_FRACTION = (47 - 208) / 416;     // ~-0.3870

const CLOSE_ZONE_WIDTH = 100;
const CLOSE_ZONE_HEIGHT = 56;           // was 45; widened for thumb reach

// =======================================
// LAYOUT CALCULATION
// =======================================

function computeDialogueLayout(scene)
{
    const cam = scene.cameras.main;

    dialogScale = Math.min(
        cam.width < 500 ? 0.50 : 0.66,
        (cam.width - DIALOGUE_MARGIN * 2) / 630,
        (cam.height * DIALOGUE_MAX_HEIGHT_RATIO) / 280
    );

    dialogX = cam.centerX;

    // Original dialogue image size
    dialogWidth = 630 * dialogScale;
    dialogHeight = 280 * dialogScale;

    dialogY = cam.height - DIALOGUE_BOTTOM_MARGIN - (dialogHeight / 2);

    MASK_WIDTH = dialogWidth * 0.8;
    MASK_HEIGHT = dialogHeight * 0.69;

    MASK_X = dialogX - (MASK_WIDTH / 2) + 6;
    MASK_Y = dialogY - (MASK_HEIGHT / 2) + 18;
}

// Repositions already-created dialogue elements using the values
// computeDialogueLayout() just wrote. Used on initial create and
// again on every viewport resize (orientation change, mobile
// address-bar collapse, etc.) so the box stays anchored to the
// viewport instead of the stale size it was created with.
// Derives the close-button hit zone's center from the background image's
// *actual* rendered bounds, so it can never separate from the artwork.
function closeZonePosition()
{
    return {
        x: dialogX + dialogueBackground.displayWidth * CLOSE_GLYPH_OFFSET_X_FRACTION,
        y: dialogY + dialogueBackground.displayHeight * CLOSE_GLYPH_OFFSET_Y_FRACTION
    };
}

function drawDebugHitzone()
{
    if (!DEBUG_HITZONE) return;

    dialogueDebugGraphics.clear();
    dialogueDebugGraphics.lineStyle(2, 0xff0000, 1);
    dialogueDebugGraphics.strokeRect(
        dialogueCloseZone.x - dialogueCloseZone.width / 2,
        dialogueCloseZone.y - dialogueCloseZone.height / 2,
        dialogueCloseZone.width,
        dialogueCloseZone.height
    );
}

function applyDialogueLayout()
{
    dialogueBackground
        .setPosition(dialogX, dialogY)
        .setScale(dialogScale);

    dialogueTitle.setPosition(
        dialogX - (dialogWidth * 0.29),
        dialogY - (dialogHeight * 0.37)
    );

    const closePos = closeZonePosition();

    dialogueCloseZone.setPosition(closePos.x, closePos.y);

    drawDebugHitzone();

    dialogueMaskGraphics.clear();
    dialogueMaskGraphics.fillStyle(0xffffff);
    dialogueMaskGraphics.fillRect(
        MASK_X,
        MASK_Y,
        MASK_WIDTH,
        MASK_HEIGHT
    );

    dialogueText.setWordWrapWidth(
        MASK_WIDTH - (TEXT_PADDING_X * 2),
        true
    );

    messageContainer.setPosition(MASK_X, MASK_Y);

    // If a resize happens mid-conversation, re-anchor the scroll
    // state too rather than leaving it clipped against the old mask.
    if (dialogueOpen)
    {
        scrollOffset = 0;

        dialogueText.setPosition(TEXT_PADDING_X, TEXT_PADDING_Y);

        const EXTRA_BOTTOM_PADDING = 57;

        maxScroll = Math.max(
            0,
            dialogueText.height -
            MASK_HEIGHT +
            EXTRA_BOTTOM_PADDING
        );
    }
}

// =======================================
// CREATE DIALOGUE
// =======================================

function createDialogue(scene)
{
    const cam = scene.cameras.main;

    computeDialogueLayout(scene);

    // ----------------------------
    // Dark overlay
    // ----------------------------

    dialogueOverlay = scene.add.rectangle(
        cam.centerX,
        cam.centerY,
        cam.width,
        cam.height,
        0x000000,
        0.55
    )
    .setScrollFactor(0)
    .setDepth(9998)
    .setVisible(false);

    // ----------------------------
    // Dialogue box
    // ----------------------------

    dialogueBackground = scene.add.image(
        dialogX,
        dialogY,
        "dialogueBox"
    )
    .setScale(dialogScale)
    .setScrollFactor(0)
    .setDepth(10000)
    .setVisible(false)
    .setInteractive();

    // ----------------------------
    // Speaker name
    // ----------------------------

    dialogueTitle = scene.add.text(
        dialogX - (dialogWidth * 0.29),
        dialogY - (dialogHeight * 0.37),
        "",
        {
            fontFamily: BODY_FONT,
            fontSize: "20px",
            fontStyle: "bold",
            color: "#ad027a"
        }
    )
    .setScrollFactor(0)
    .setDepth(10001)
    .setVisible(false);

    // ----------------------------
    // Message container
    // ----------------------------

    messageContainer = scene.add.container(
        MASK_X,
        MASK_Y
    );

    messageContainer
        .setScrollFactor(0)
        .setDepth(10001)
        .setVisible(false);

    dialogueText = scene.add.text(
        TEXT_PADDING_X,
        TEXT_PADDING_Y,
        "",
        {
            fontFamily: BODY_FONT,
            fontSize: "15px",
            color: "#3f2b2b",
            lineSpacing: 5,
            wordWrap:
            {
                width: MASK_WIDTH - (TEXT_PADDING_X * 2),
                useAdvancedWrap: true
            }
        }
    );

    dialogueText.setOrigin(0,0);

    messageContainer.add(dialogueText);

    // ----------------------------
    // Text mask
    // ----------------------------

    dialogueMaskGraphics = scene.add.graphics();

    dialogueMaskGraphics
        .setScrollFactor(0)
        .setDepth(9999);

    dialogueMaskGraphics.fillStyle(0xffffff);

    dialogueMaskGraphics.fillRect(
        MASK_X,
        MASK_Y,
        MASK_WIDTH,
        MASK_HEIGHT
    );

    dialogueMask = dialogueMaskGraphics.createGeometryMask();

    messageContainer.setMask(dialogueMask);

    dialogueMaskGraphics.visible = false;

    // ----------------------------
    // Close button area
    // ----------------------------

    const closePos = closeZonePosition();

    dialogueCloseZone = scene.add.zone(
        closePos.x,
        closePos.y,
        CLOSE_ZONE_WIDTH,
        CLOSE_ZONE_HEIGHT
    )
    .setScrollFactor(0)
    .setDepth(10002)
    .setInteractive({ useHandCursor:true })
    .setVisible(false);

    dialogueCloseZone.on("pointerdown", closeDialogue);

    dialogueDebugGraphics = scene.add.graphics()
        .setScrollFactor(0)
        .setDepth(10003)
        .setVisible(false);

    drawDebugHitzone();

    // ----------------------------
    // Drag scrolling
    // ----------------------------

    dialogueBackground.on("pointerdown",(pointer)=>
    {
        if(!dialogueOpen) return;

        isDragging = true;
        touchStartY = pointer.y;
    });

    scene.input.on("pointerup",()=>
    {
        isDragging = false;
    });

    dialogueBackground.on("pointermove",(pointer)=>
    {
        if(!dialogueOpen || !isDragging || !pointer.isDown)
            return;

        const deltaY = pointer.y - touchStartY;

        touchStartY = pointer.y;

        scrollOffset += deltaY;

        scrollOffset = Phaser.Math.Clamp(
            scrollOffset,
            -maxScroll,
            0
        );

        dialogueText.y = scrollOffset;
    });

    // ----------------------------
    // Mouse wheel
    // ----------------------------

    scene.input.on("wheel",(pointer,gameObjects,deltaX,deltaY)=>
    {
        if(!dialogueOpen || !messageContainer.visible)
            return;

        scrollOffset -= deltaY * 0.5;

        scrollOffset = Phaser.Math.Clamp(
            scrollOffset,
            -maxScroll,
            0
        );

        dialogueText.y = scrollOffset;
    });

    // ----------------------------
    // Re-anchor to viewport on resize
    // ----------------------------
    // Phaser.Scale.RESIZE can report a stale camera size at create()
    // time on mobile (address-bar collapse, orientation change), which
    // is what left the box off-centre / overflowing the right edge.
    // Recomputing on every resize keeps it pinned to the real viewport.

    scene.scale.on("resize", () =>
    {
        computeDialogueLayout(scene);
        applyDialogueLayout();
    });
}

// =======================================
// OPEN DIALOGUE
// =======================================

function openDialogue(name)
{
    dialogueOpen = true;

    // Show UI
    dialogueOverlay.setVisible(true);
    dialogueBackground.setVisible(true);

    dialogueTitle.setText(name);
    dialogueTitle.setVisible(true);

    // Reset container position
    messageContainer.setPosition(
        MASK_X,
        MASK_Y
    );

    messageContainer.setVisible(true);

    // Reset text position
    scrollOffset = 0;

    dialogueText.setPosition(
        TEXT_PADDING_X,
        TEXT_PADDING_Y
    );

    dialogueText.setY(TEXT_PADDING_Y);

    // Load message
    const fullMessage =
        messages[name] || "(No message set)";

    dialogueText.setText(fullMessage);

    dialogueText.updateText();

    // Calculate scroll amount
    const EXTRA_BOTTOM_PADDING = 57;

    maxScroll = Math.max(
        0,
        dialogueText.height -
        MASK_HEIGHT +
        EXTRA_BOTTOM_PADDING
    );

    dialogueCloseZone.setVisible(true);

    if (DEBUG_HITZONE) dialogueDebugGraphics.setVisible(true);

    // Track unique messages
    if (!readMessages[name])
    {
        readMessages[name] = true;
        messagesRead++;

        console.log(
            "Messages Read:",
            messagesRead
        );
    }
}

// =======================================
// CLOSE DIALOGUE
// =======================================

function closeDialogue() {
    dialogueOpen = false;

    dialogueOverlay.setVisible(false);
    dialogueBackground.setVisible(false);
    dialogueTitle.setVisible(false);
    messageContainer.setVisible(false);
    dialogueCloseZone.setVisible(false);

    if (DEBUG_HITZONE) dialogueDebugGraphics.setVisible(false);
}
