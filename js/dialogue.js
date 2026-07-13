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

// Mask and layout constants
const MASK_X = 205;
const MASK_Y = 445;
const MASK_WIDTH = 405;
const MASK_HEIGHT = 192;
const TEXT_PADDING_X = 8;
const TEXT_PADDING_Y = -4;


// =======================================
// CREATE DIALOGUE
// =======================================

function createDialogue(scene) {
    // Dark overlay
    dialogueOverlay = scene.add.rectangle(
        scene.cameras.main.width / 2,
        scene.cameras.main.height / 2,
        scene.cameras.main.width,
        scene.cameras.main.height,
        0x000000,
        0.55
    ).setScrollFactor(0).setDepth(9998).setVisible(false);

    // Dialogue background image
    dialogueBackground = scene.add.image(400, 470, "dialogueBox")
        .setScale(0.60)
        .setScrollFactor(0)
        .setDepth(10000)
        .setVisible(false)
        .setInteractive();

    // Title (speaker name)
    dialogueTitle = scene.add.text(215, 412, "", {
        fontFamily: "Arial",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#ad027a"
    }).setScrollFactor(0).setDepth(10001).setVisible(false);

    // Container anchored at mask top-left
    messageContainer = scene.add.container(MASK_X, MASK_Y);
    messageContainer.setScrollFactor(0).setDepth(10001).setVisible(false);

    // Dialogue text inside container
    dialogueText = scene.add.text(TEXT_PADDING_X, TEXT_PADDING_Y, "", {
        fontFamily: "Verdana",
        fontSize: "15px",
        color: "#3f2b2b",
        lineSpacing: 5,
        wordWrap: { width: MASK_WIDTH - (TEXT_PADDING_X * 2), useAdvancedWrap: true }
    });
    dialogueText.setOrigin(0, 0);
    messageContainer.add(dialogueText);

    // Mask (white area)
    const graphics = scene.add.graphics();

    graphics.setScrollFactor(0);

    graphics.setDepth(9999);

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

    // Close zone (adjust to match your art)
    dialogueCloseZone = scene.add.zone(580, 385, 100, 40)
        .setScrollFactor(0)
        .setDepth(10002)
        .setInteractive({ useHandCursor: true })
        .setVisible(false);

    dialogueCloseZone.on("pointerdown", () => { closeDialogue(); });

    // Pointer drag scrolling
    dialogueBackground.on("pointerdown", (pointer) => {
        if (!dialogueOpen) return;
        isDragging = true;
        touchStartY = pointer.y;
    });

    scene.input.on("pointerup", () => { isDragging = false; });

    dialogueBackground.on("pointermove", (pointer) => {
        if (!dialogueOpen || !isDragging || !pointer.isDown) return;

        const deltaY = pointer.y - touchStartY;
        touchStartY = pointer.y;

        scrollOffset += deltaY;
        scrollOffset = Phaser.Math.Clamp(scrollOffset, -maxScroll, 0);
        dialogueText.y = scrollOffset;
    });

    // Mouse wheel scrolling
    scene.input.on("wheel", (pointer, gameObjects, deltaX, deltaY) => {
        if (!dialogueOpen || !messageContainer.visible) return;

        scrollOffset -= deltaY * 0.5;
        scrollOffset = Phaser.Math.Clamp(scrollOffset, -maxScroll, 0);
        dialogueText.y = scrollOffset;
    });
}

// =======================================
// OPEN DIALOGUE
// =======================================

function openDialogue(name) {
    dialogueOpen = true;

    dialogueOverlay.setVisible(true);
    dialogueBackground.setVisible(true);

    dialogueTitle.setText(name);
    dialogueTitle.setVisible(true);

    // ----------------------------
    // Reset everything EVERY time
    // ----------------------------

    messageContainer.setPosition(
        MASK_X,
        MASK_Y
    );

    dialogueText.setPosition(
        TEXT_PADDING_X,
        0
    );

    scrollOffset = 0;

    dialogueText.setY(0);

    messageContainer.setScrollFactor(0);

    dialogueText.setScrollFactor(0);

    messageContainer.setVisible(true);

    const fullMessage = messages[name] || "(No message set)";
    dialogueText.setText(fullMessage);

    dialogueText.updateText();

    const EXTRA_BOTTOM_PADDING = 57;
    maxScroll = Math.max(
        0,
        dialogueText.height - MASK_HEIGHT + EXTRA_BOTTOM_PADDING
    );

    dialogueCloseZone.setVisible(true);

    // Count unique messages
    if (!readMessages[name]) {
        readMessages[name] = true;
        messagesRead++;
        console.log("Messages Read:", messagesRead);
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
