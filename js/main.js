// =======================================
// GAME CONFIGURATION
// =======================================

const config = {
    type: Phaser.AUTO,

    parent: "game",

    backgroundColor: "#8ED6FF",

    pixelArt: true,

    scale:
    {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,

        width: 800,
        height: 600
    },

    physics:
    {
        default: "arcade",

        arcade:
        {
            debug: false
        }
    },

    scene:
    {
        preload,
        create,
        update
    }
};

const game = new Phaser.Game(config);

// =======================================
// GLOBAL VARIABLES
// =======================================

let joystick;
let joystickData = {
    x: 0,
    y: 0
};
let player;
let Anushka;
let Devanshu;
let Rohan;

let Gayatri;
let Minal;
let Vatsala;
let Shalmali;
let Nita;
let Varsha;
let Aarti;
let Sharmila;

let cursors;
let map;
let bgMusic;

let groundLayer;
let pathLayer;
let pondLayer;
let flowerLayer;
let treeLayer;
let objectLayer;
let collisionLayer;
let aboveLayer;

// =======================================
// Dialogue
// =======================================

let interactKey;

// =======================================
// PRELOAD FUNCTION
// =======================================

function preload() {
    // Load Tiled Map
    this.load.tilemapTiledJSON("garden", "assets/maps/garden.tmj");
    this.load.audio("bgMusic", "assets/audio/background.mp3");
    // Spring Ruins Tilesets
    this.load.image("SpringRuins_A2", "assets/tiles/VS66_SpringRuins/VS66_SR_A2.png");
    this.load.image("SpringRuins_A1", "assets/tiles/VS66_SpringRuins/VS66_SR_A1.png");
    this.load.image("SpringRuins_A4", "assets/tiles/VS66_SpringRuins/VS66_SR_A4.png");
    this.load.image("SpringRuins_B", "assets/tiles/VS66_SpringRuins/VS66_SR_B.png");
    this.load.image("SpringRuins_C", "assets/tiles/VS66_SpringRuins/VS66_SR_C.png");

    // Tiny Wonder Forest
    this.load.image("village", "assets/tiles/Tiny Wonder Forest 1.0/items&objects/summer and spring items.png");
    this.load.image("village2", "assets/tiles/Tiny Wonder Forest 1.0/items&objects/furniture.png");
    this.load.image("village3", "assets/tiles/Tiny Wonder Forest 1.0/items&objects/objects.png");

    // Texture Pack
    this.load.image("TX Tileset Grass", "assets/tiles/Texture/TX Tileset Grass.png");
    this.load.image("TX Props", "assets/tiles/Texture/TX Props.png");

    // Converted Tilesets
    this.load.image("Bushes", "assets/tiles/ConvertedTiles/Bushes.png");
    this.load.image("Flowers", "assets/tiles/ConvertedTiles/Flowers.png");
    this.load.image("Trees", "assets/tiles/ConvertedTiles/Trees.png");
    this.load.image("potions", "assets/tiles/ConvertedTiles/potions.png");
    this.load.image("trees2", "assets/tiles/ConvertedTiles/trees2.png");

    // Dialogue Box
    this.load.image(
        "dialogueBox",
        "assets/images/dialogue/dialogue_box.png"
    );

    // Jhansi Walking Spritesheet
    this.load.spritesheet("jhansi", "assets/sprites/jhansi/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Anushka
    this.load.spritesheet("Anushka", "assets/sprites/Anushka/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Devanshu
    this.load.spritesheet("Devanshu", "assets/sprites/Devanshu/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Rohan
    this.load.spritesheet("Rohan", "assets/sprites/Rohan/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Gayatri
    this.load.spritesheet("Gayatri", "assets/sprites/Gayatri/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Minal
    this.load.spritesheet("Minal", "assets/sprites/Minal/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Vatsala
    this.load.spritesheet("Vatsala", "assets/sprites/Vatsala/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Shalmali
    this.load.spritesheet("Shalmali", "assets/sprites/Shalmali/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Nita
    this.load.spritesheet("Nita", "assets/sprites/Nita/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Varsha
    this.load.spritesheet("Varsha", "assets/sprites/Varsha/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Aarti
    this.load.spritesheet("Aarti", "assets/sprites/Aarti/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    // Sharmila
    this.load.spritesheet("Sharmila", "assets/sprites/Sharmila/standard/walk.png", {
        frameWidth: 64,
        frameHeight: 64
    });
}

// =======================================
// CREATE FUNCTION
// =======================================

function create() {
    // Load Tilemap
    map = this.make.tilemap({ key: "garden" });

    // Register Tilesets
    const springA2 = map.addTilesetImage("SpringRuins_A2", "SpringRuins_A2");
    const springA1 = map.addTilesetImage("SpringRuins_A1", "SpringRuins_A1");
    const springA4 = map.addTilesetImage("SpringRuins_A4", "SpringRuins_A4");
    const springB = map.addTilesetImage("SpringRuins_B", "SpringRuins_B");
    const springC = map.addTilesetImage("SpringRuins_C", "SpringRuins_C");

    const village = map.addTilesetImage("village", "village");
    const village2 = map.addTilesetImage("village2", "village2");
    const village3 = map.addTilesetImage("village3", "village3");

    const grass = map.addTilesetImage("TX Tileset Grass", "TX Tileset Grass");
    const props = map.addTilesetImage("TX Props", "TX Props");

    const bushes = map.addTilesetImage("Bushes", "Bushes");
    const flowers = map.addTilesetImage("Flowers", "Flowers");
    const trees = map.addTilesetImage("Trees", "Trees");
    const potions = map.addTilesetImage("potions", "potions");
    const trees2 = map.addTilesetImage("trees2", "trees2");

    const allTilesets = [
        springA2, springA1, springA4, springB, springC,
        village, village2, village3,
        grass, props,
        bushes, flowers, trees, potions, trees2
    ];

    // Create Layers
    groundLayer = map.createLayer("Ground", allTilesets, 0, 0);
    pathLayer = map.createLayer("Paths", allTilesets, 0, 0);
    pondLayer = map.createLayer("pond", allTilesets, 0, 0);
    flowerLayer = map.createLayer("Flowers", allTilesets, 0, 0);
    treeLayer = map.createLayer("Trees", allTilesets, 0, 0);
    objectLayer = map.createLayer("Objects", allTilesets, 0, 0);
    aboveLayer = map.createLayer("AbovePlayer", allTilesets, 0, 0);


    // =======================
    // Create Player
    // =======================

    player = this.physics.add.sprite(
        400,
        300,
        "jhansi",
        0
    );

    player.setScale(1.5);
    player.setCollideWorldBounds(true);
    player.setDepth(1000);

    // Jhansi name tag
    player.nameTag = this.add.text(
        player.x,
        player.y - 70, // above head
        "Jhansi",
        {
            fontFamily: "Pixelify Sans",
            fontSize: 30,
            color: "#ffccff",          // soft pink or any color you like
            backgroundColor: "#524e4ecc", // semi-opaque rounded background
            padding: { left: 8, right: 8, top: 4, bottom: 4 }
        }
    ).setOrigin(0.5);

    // =======================
    // NPCs
    // =======================

    Anushka = this.physics.add.staticSprite(1010, 180, "Anushka", 26);
    Anushka.setScale(1.5);
    Anushka.setDepth(1000);

    Devanshu = this.physics.add.staticSprite(1470, 180, "Devanshu", 26);
    Devanshu.setScale(1.5);
    Devanshu.setDepth(1000);

    Rohan = this.physics.add.staticSprite(282, 437, "Rohan", 26);
    Rohan.setScale(1.5);
    Rohan.setDepth(1000);

    Gayatri = this.physics.add.staticSprite(500, 250, "Gayatri", 26);
    Gayatri.setScale(1.5);
    Gayatri.setDepth(1000);

    Minal = this.physics.add.staticSprite(727, 248, "Minal", 26);
    Minal.setScale(1.5);
    Minal.setDepth(1000);

    Vatsala = this.physics.add.staticSprite(930, 472, "Vatsala", 26);
    Vatsala.setScale(1.5);
    Vatsala.setDepth(1000);

    Shalmali = this.physics.add.staticSprite(1150, 1000, "Shalmali", 26);
    Shalmali.setScale(1.5);
    Shalmali.setDepth(1000);

    Nita = this.physics.add.staticSprite(223, 828, "Nita", 26);
    Nita.setScale(1.5);
    Nita.setDepth(1000);

    Varsha = this.physics.add.staticSprite(410, 1268, "Varsha", 26);
    Varsha.setScale(1.5);
    Varsha.setDepth(1000);

    Aarti = this.physics.add.staticSprite(628, 1020, "Aarti", 26);
    Aarti.setScale(1.5);
    Aarti.setDepth(1000);

    Sharmila = this.physics.add.staticSprite(1345, 810, "Sharmila", 26);
    Sharmila.setScale(1.5);
    Sharmila.setDepth(1000);


function addNameTag(scene, npc, name, color) {
    return scene.add.text(
        npc.x,
        npc.y - 60,
        name,
        {
            fontFamily: "Pixelify Sans",
            fontSize: 30,
            color: color,
            backgroundColor: "#524e4e89", // light semi-transparent white
            padding: { left: 8, right: 8, top: 4, bottom: 4 }
        }
    ).setOrigin(0.5);
}



// Apply to remaining NPCs
addNameTag(this, Anushka, "Anushka", "#ff33cc");   // magenta
addNameTag(this, Devanshu, "Devanshu", "#33ccff"); // sky blue
addNameTag(this, Rohan, "Rohan", "#66ff33");       // lime green
addNameTag(this, Gayatri, "Gayatri", "#ffcc00");   // gold
addNameTag(this, Minal, "Minal", "#cc00ff");       // violet
addNameTag(this, Vatsala, "Vatsala", "#ff66ff");   // pink
addNameTag(this, Shalmali, "Shalmali", "#00ff00"); // green
addNameTag(this, Nita, "Nita", "#ffff00");         // yellow
addNameTag(this, Varsha, "Varsha", "#ff0000");     // red
addNameTag(this, Aarti, "Aarti", "#00ccff");       // cyan
addNameTag(this, Sharmila, "Sharmila", "#ff9900"); // orange


    // =======================================
    // MOBILE TAP SUPPORT
    // =======================================

    Gayatri.setInteractive();

    Gayatri.on("pointerdown", () => {
        openDialogue("Gayatri");
    });

    Minal.setInteractive();

    Minal.on("pointerdown", () => {
        openDialogue("Minal");
    });

    Vatsala.setInteractive();

    Vatsala.on("pointerdown", () => {
        openDialogue("Vatsala");
    });

    Shalmali.setInteractive();

    Shalmali.on("pointerdown", () => {
        openDialogue("Shalmali");
    });

    Nita.setInteractive();

    Nita.on("pointerdown", () => {
        openDialogue("Nita");
    });

    Varsha.setInteractive();

    Varsha.on("pointerdown", () => {
        openDialogue("Varsha");
    });

    Aarti.setInteractive();

    Aarti.on("pointerdown", () => {
        openDialogue("Aarti");
    });

    Sharmila.setInteractive();

    Sharmila.on("pointerdown", () => {
        openDialogue("Sharmila");
    });

    Anushka.setInteractive();

    Anushka.on("pointerdown", () => {
        openDialogue("Anushka");
    });

    Devanshu.setInteractive();

    Devanshu.on("pointerdown", () => {
        openDialogue("Devanshu");
    });

    Rohan.setInteractive();

    Rohan.on("pointerdown", () => {
        openDialogue("Rohan");
    });


    // =======================
    // Collisions (enable later)
    // =======================
    if (map.getLayer("Collision")) {
        collisionLayer = map.createLayer(
            "Collision",
            allTilesets,
            0,
            0
        );

        collisionLayer.setCollisionBetween(1, 100000);

        this.physics.add.collider(
            player,
            collisionLayer
        );

        // Optional: hide the collision layer
        //collisionLayer.setVisible(false);
    }

    // Keyboard Input
    cursors = this.input.keyboard.createCursorKeys();

    // Interaction key
    interactKey = this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.E
    );

    // Create dialogue UI
    createDialogue(this);
    
    joystick = nipplejs.create({

        zone: document.getElementById("game"),

        mode: "dynamic",

        color: "white",

        fadeTime: 0,

        restOpacity: 0,

        size: 120
    });

    joystick.on("move", (evt, data) => {
        if (dialogueOpen) return; // ignore joystick while dialogue is open
        joystickData.x = data.vector.x;
        joystickData.y = -data.vector.y;
    });

    joystick.on("end", () => {
        if (dialogueOpen) return;
        joystickData.x = 0;
        joystickData.y = 0;
    });



    // Animations
    this.anims.create({
        key: "walk-down",
        frames: this.anims.generateFrameNumbers("jhansi", { start: 26, end: 34 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: "walk-left",
        frames: this.anims.generateFrameNumbers("jhansi", { start: 13, end: 21 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: "walk-right",
        frames: this.anims.generateFrameNumbers("jhansi", { start: 39, end: 47 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: "walk-up",
        frames: this.anims.generateFrameNumbers("jhansi", { start: 0, end: 8 }),
        frameRate: 10,
        repeat: -1
    });

    // Camera
    this.cameras.main.startFollow(player);
    this.cameras.main.roundPixels = true;
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    // Background Music
    bgMusic = this.sound.add("bgMusic", {
        volume: 1,
        loop: true
    });

    // Both paths below can end up resolving off the same user gesture on
    // mobile (context.resume() from the first stays pending until the
    // user's first tap, same tap the pointerdown fallback fires on), so
    // bgMusic.isPlaying isn't a safe guard — it can lag behind play().
    // This flag is set synchronously, before either await/then can hand
    // control back to the other path, so only one of them ever starts it.
    let bgMusicStarted = false;

    const startBgMusic = () => {
        if (bgMusicStarted) return;
        bgMusicStarted = true;
        bgMusic.play();
    };

    // Try to start immediately (works on desktop)
    this.sound.context.resume().then(startBgMusic);

    // Fallback for mobile (if autoplay is blocked)
    this.input.once("pointerdown", async () => {
        await this.sound.context.resume();
        startBgMusic();
    });


}

// =======================================
// UPDATE FUNCTION
// =======================================
function update() {
    const speed = 180;

    if (player.nameTag) {
        player.nameTag.setPosition(player.x, player.y - 70);
    }


    // Dialogue open: freeze player
    if (dialogueOpen) {
        player.setVelocity(0);

        // Desktop fallback: press E to close
        if (Phaser.Input.Keyboard.JustDown(interactKey)) {
            closeDialogue();
        }
        return;
    }

    // Player movement (joystick first)
    player.setVelocity(0);

    if (Math.abs(joystickData.x) > 0.1 || Math.abs(joystickData.y) > 0.1) {
        player.setVelocity(joystickData.x * speed, joystickData.y * speed);

        if (Math.abs(joystickData.x) > Math.abs(joystickData.y)) {
            if (joystickData.x > 0) player.anims.play("walk-right", true);
            else player.anims.play("walk-left", true);
        } else {
            if (joystickData.y > 0) player.anims.play("walk-down", true);
            else player.anims.play("walk-up", true);
        }
    }


    // Dynamic depth sorting
    player.setDepth(player.y);
    Anushka.setDepth(Anushka.y);
    Devanshu.setDepth(Devanshu.y);
    Rohan.setDepth(Rohan.y);
    Gayatri.setDepth(Gayatri.y);
    Minal.setDepth(Minal.y);
    Vatsala.setDepth(Vatsala.y);
    Shalmali.setDepth(Shalmali.y);
    Nita.setDepth(Nita.y);
    Varsha.setDepth(Varsha.y);
    Aarti.setDepth(Aarti.y);
    Sharmila.setDepth(Sharmila.y);


    // Mobile NPC interaction labels
    checkNPCInteraction(this, Gayatri, "Gayatri");
    checkNPCInteraction(this, Minal, "Minal");
    checkNPCInteraction(this, Vatsala, "Vatsala");
    checkNPCInteraction(this, Shalmali, "Shalmali");
    checkNPCInteraction(this, Nita, "Nita");
    checkNPCInteraction(this, Varsha, "Varsha");
    checkNPCInteraction(this, Aarti, "Aarti");
    checkNPCInteraction(this, Sharmila, "Sharmila");
    checkNPCInteraction(this, Anushka, "Anushka");
    checkNPCInteraction(this, Devanshu, "Devanshu");
    checkNPCInteraction(this, Rohan, "Rohan");


}

function checkNPCInteraction(scene, npc, name) {
    const distance = Phaser.Math.Distance.Between(player.x, player.y, npc.x, npc.y);
    if (distance < 80) {
        if (!npc.interactText) {
            npc.interactText = scene.add.text(npc.x, npc.y - 50, "Interact", {
                fontFamily: "Arial",
                fontSize: "14px",
                color: "#ffffff",
                backgroundColor: "#00000088",
                padding: { left: 4, right: 4, top: 2, bottom: 2 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            npc.interactText.on("pointerdown", () => {
                openDialogue(name);
            });
        }
    } else {
        if (npc.interactText) {
            npc.interactText.destroy();
            npc.interactText = null;
        }
    }
}
