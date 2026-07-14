// =======================================
// DIALOGUE SYSTEM
// =======================================

let dialogueOverlay;
let dialogueBackground;
let dialogueTitle;
let dialogueText;
let dialogueCloseZone;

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

const TEXT_PADDING_X = 8;
const TEXT_PADDING_Y = -4;

// =======================================
// CREATE DIALOGUE
// =======================================

function createDialogue(scene)
{
    const cam = scene.cameras.main;

    // ----------------------------
    // Responsive dialogue layout
    // ----------------------------

    const dialogScale = cam.width < 500 ? 0.50 : 0.60;

    const dialogX = cam.centerX;
    const dialogY = cam.height - 130;

    // Original dialogue image size
    const dialogWidth = 630 * dialogScale;
    const dialogHeight = 280 * dialogScale;

    MASK_WIDTH = dialogWidth * 0.64;
    MASK_HEIGHT = dialogHeight * 0.69;

    MASK_X = dialogX - (MASK_WIDTH / 2) + 6;
    MASK_Y = dialogY - (MASK_HEIGHT / 2) + 18;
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
        dialogY - (dialogHeight * 0.34),
        "",
        {
            fontFamily: "Arial",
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
            fontFamily: "Verdana",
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

    const graphics = scene.add.graphics();

    graphics
        .setScrollFactor(0)
        .setDepth(9999);

    graphics.fillStyle(0xffffff);

    graphics.fillRect(
        MASK_X,
        MASK_Y,
        MASK_WIDTH,
        MASK_HEIGHT
    );

    dialogueMask = graphics.createGeometryMask();

    messageContainer.setMask(dialogueMask);

    graphics.visible = false;

    // ----------------------------
    // Close button area
    // ----------------------------

    dialogueCloseZone = scene.add.zone(
        dialogX + (dialogWidth * 0.26),
        dialogY - (dialogHeight * 0.48),
        100,
        45
    )
    .setScrollFactor(0)
    .setDepth(10002)
    .setInteractive({ useHandCursor:true })
    .setVisible(false);

    dialogueCloseZone.on("pointerdown", closeDialogue);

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
}
