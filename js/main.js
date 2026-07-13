// =======================================
// GAME CONFIGURATION
// =======================================

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#8ED6FF",
    pixelArt: true,
    physics: {
        default: "arcade",
        arcade: {
            debug: false
        }
    },
    scene: {
        preload,
        create,
        update
    }
};

const game = new Phaser.Game(config);

// =======================================
// GLOBAL VARIABLES
// =======================================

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
    const gayatriName = this.add.text(
        Gayatri.x,
        Gayatri.y + 42,
        "Gayatri",
        {
            fontFamily: "Arial",
            fontSize: "14px",
            color: "#ffffff",
            backgroundColor: "#00000088",
            padding: {
                left: 4,
                right: 4,
                top: 2,
                bottom: 2
            }
        }
    );

    gayatriName.setOrigin(0.5);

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

    // =======================
    // Collisions (enable later)
    // =======================
    if (map.getLayer("Collision"))
    {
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

    bgMusic = this.sound.add("bgMusic", {
        volume: 0.35,
        loop: true
    });

    this.input.once("pointerdown", () =>
    {
        bgMusic.play();
    });
}

// =======================================
// UPDATE FUNCTION
// =======================================

function update() {

    const speed = 180;

    // ==========================
    // If dialogue is open
    // ==========================
    if (dialogueOpen) {
        player.setVelocity(0);

        // Press E again to close
        if (Phaser.Input.Keyboard.JustDown(interactKey)) {
            closeDialogue();
        }

        return;
    }

    // ==========================
    // Player Movement
    // ==========================
    player.setVelocity(0);

    if (cursors.left.isDown) {
        player.setVelocityX(-speed);
        player.anims.play("walk-left", true);
    }
    else if (cursors.right.isDown) {
        player.setVelocityX(speed);
        player.anims.play("walk-right", true);
    }
    else if (cursors.up.isDown) {
        player.setVelocityY(-speed);
        player.anims.play("walk-up", true);
    }
    else if (cursors.down.isDown) {
        player.setVelocityY(speed);
        player.anims.play("walk-down", true);
    }
    else {
        player.anims.stop();
    }

    // ==========================
    // NPC Interaction
    // ==========================

    if (Phaser.Input.Keyboard.JustDown(interactKey)) {

        if (Phaser.Math.Distance.Between(player.x, player.y, Gayatri.x, Gayatri.y) < 80)
            openDialogue("Gayatri");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Minal.x, Minal.y) < 80)
            openDialogue("Minal");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Vatsala.x, Vatsala.y) < 80)
            openDialogue("Vatsala");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Shalmali.x, Shalmali.y) < 80)
            openDialogue("Shalmali");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Nita.x, Nita.y) < 80)
            openDialogue("Nita");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Varsha.x, Varsha.y) < 80)
            openDialogue("Varsha");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Aarti.x, Aarti.y) < 80)
            openDialogue("Aarti");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Sharmila.x, Sharmila.y) < 80)
            openDialogue("Sharmila");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Anushka.x, Anushka.y) < 80)
            openDialogue("Anushka");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Devanshu.x, Devanshu.y) < 80)
            openDialogue("Devanshu");

        else if (Phaser.Math.Distance.Between(player.x, player.y, Rohan.x, Rohan.y) < 80)
            openDialogue("Rohan");

    }

    // ==========================================
    // Dynamic Depth Sorting (RPG Style)
    // ==========================================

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

}