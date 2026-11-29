/* =========================================================
   SREE NARAYANA HSS OKKAL
   3D SCHOOL CAMPUS ENGINE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.add("active");
        });
    }

    if (closeMenu && mobileMenu) {
        closeMenu.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    }

    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });


    /* =====================================================
       YEAR
    ===================================================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================================
       THREE.JS
    ===================================================== */

    if (typeof THREE === "undefined") {
        console.error("Three.js was not loaded.");
        return;
    }

    const canvas = document.getElementById("threeCanvas");

    if (!canvas) {
        console.error("threeCanvas not found.");
        return;
    }


    /* =====================================================
       SCENE
    ===================================================== */

    const scene = new THREE.Scene();

    scene.fog = new THREE.Fog(
        0x250307,
        8,
        28
    );


    /* =====================================================
       CAMERA
    ===================================================== */

    const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );

    camera.position.set(
        8,
        4.5,
        12
    );


    /* =====================================================
       RENDERER
    ===================================================== */

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.7)
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );


    /* =====================================================
       LIGHTING
    ===================================================== */

    const ambientLight =
        new THREE.AmbientLight(
            0xffffff,
            2
        );

    scene.add(ambientLight);


    const sunLight =
        new THREE.DirectionalLight(
            0xffffff,
            3
        );

    sunLight.position.set(
        8,
        12,
        8
    );

    scene.add(sunLight);


    const redLight =
        new THREE.PointLight(
            0x9b1722,
            5,
            25
        );

    redLight.position.set(
        -5,
        4,
        4
    );

    scene.add(redLight);


    /* =====================================================
       MATERIALS
    ===================================================== */

    const buildingMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xe9e2d7,
            roughness: 0.8,
            metalness: 0.05
        });


    const roofMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x7b0d16,
            roughness: 0.65
        });


    const windowMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x6bb8d9,
            roughness: 0.15,
            metalness: 0.4
        });


    const darkMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x301014,
            roughness: 0.7
        });


    const groundMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x273b2c,
            roughness: 1
        });


    const roadMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x202124,
            roughness: 1
        });


    /* =====================================================
       CAMPUS GROUP
    ===================================================== */

    const campus = new THREE.Group();

    scene.add(campus);


    /* =====================================================
       GROUND
    ===================================================== */

    const groundGeometry =
        new THREE.BoxGeometry(
            20,
            0.35,
            15
        );

    const ground =
        new THREE.Mesh(
            groundGeometry,
            groundMaterial
        );

    ground.position.y = -1;

    campus.add(ground);


    /* =====================================================
       SCHOOL BUILDING
    ===================================================== */

    const building =
        new THREE.Group();

    building.position.set(
        0,
        0,
        0
    );

    campus.add(building);


    /* Main building */

    const mainGeometry =
        new THREE.BoxGeometry(
            8,
            4.5,
            3.2
        );

    const mainBuilding =
        new THREE.Mesh(
            mainGeometry,
            buildingMaterial
        );

    mainBuilding.position.y =
        1.25;

    building.add(mainBuilding);


    /* =====================================================
       SECOND FLOOR
    ===================================================== */

    const upperGeometry =
        new THREE.BoxGeometry(
            7,
            2.2,
            3.1
        );

    const upperBuilding =
        new THREE.Mesh(
            upperGeometry,
            buildingMaterial
        );

    upperBuilding.position.set(
        0,
        4.6,
        0
    );

    building.add(upperBuilding);


    /* =====================================================
       ROOF
    ===================================================== */

    const roofGeometry =
        new THREE.BoxGeometry(
            8.5,
            0.35,
            3.7
        );

    const roof =
        new THREE.Mesh(
            roofGeometry,
            roofMaterial
        );

    roof.position.y =
        5.75;

    building.add(roof);


    /* =====================================================
       ENTRANCE
    ===================================================== */

    const entranceGeometry =
        new THREE.BoxGeometry(
            1.6,
            2.3,
            0.4
        );

    const entrance =
        new THREE.Mesh(
            entranceGeometry,
            darkMaterial
        );

    entrance.position.set(
        0,
        0.35,
        1.72
    );

    building.add(entrance);


    /* Entrance roof */

    const entranceRoofGeometry =
        new THREE.ConeGeometry(
            1.35,
            0.9,
            4
        );

    const entranceRoof =
        new THREE.Mesh(
            entranceRoofGeometry,
            roofMaterial
        );

    entranceRoof.rotation.y =
        Math.PI / 4;

    entranceRoof.position.set(
        0,
        1.9,
        1.72
    );

    building.add(entranceRoof);


    /* =====================================================
       WINDOWS
    ===================================================== */

    function createWindow(
        x,
        y,
        z,
        rotationY = 0
    ) {

        const geometry =
            new THREE.BoxGeometry(
                0.65,
                0.8,
                0.08
            );

        const window =
            new THREE.Mesh(
                geometry,
                windowMaterial
            );

        window.position.set(
            x,
            y,
            z
        );

        window.rotation.y =
            rotationY;

        building.add(window);

        return window;
    }


    /* Front windows */

    const frontPositions = [
        -3,
        -2,
        -1,
        1,
        2,
        3
    ];

    frontPositions.forEach(x => {

        createWindow(
            x,
            1.8,
            1.64
        );

        createWindow(
            x,
            4.6,
            1.58
        );

    });


    /* Side windows */

    [-1, 0, 1].forEach(z => {

        createWindow(
            -4.04,
            1.8,
            z,
            Math.PI / 2
        );

        createWindow(
            4.04,
            1.8,
            z,
            Math.PI / 2
        );

    });


    /* =====================================================
       SCHOOL SIGN
    ===================================================== */

    const signBoardGeometry =
        new THREE.BoxGeometry(
            4.5,
            0.7,
            0.15
        );

    const signBoard =
        new THREE.Mesh(
            signBoardGeometry,
            roofMaterial
        );

    signBoard.position.set(
        0,
        6.35,
        0
    );

    building.add(signBoard);


    /* =====================================================
       SCHOOL FLAG
    ===================================================== */

    const poleGeometry =
        new THREE.CylinderGeometry(
            0.035,
            0.035,
            3,
            8
        );

    const pole =
        new THREE.Mesh(
            poleGeometry,
            darkMaterial
        );

    pole.position.set(
        2.7,
        7,
        0
    );

    building.add(pole);


    const flagGeometry =
        new THREE.BoxGeometry(
            1.1,
            0.65,
            0.03
        );

    const flagMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            side: THREE.DoubleSide
        });

    const flag =
        new THREE.Mesh(
            flagGeometry,
            flagMaterial
        );

    flag.position.set(
        3.2,
        7.9,
        0
    );

    building.add(flag);


    /* =====================================================
       SCHOOL ROAD
    ===================================================== */

    const roadGeometry =
        new THREE.BoxGeometry(
            3.5,
            0.08,
            15
        );

    const road =
        new THREE.Mesh(
            roadGeometry,
            roadMaterial
        );

    road.position.set(
        0,
        -0.78,
        6
    );

    campus.add(road);


    /* =====================================================
       ROAD MARKINGS
    ===================================================== */

    const markingMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xffffff
        });

    for (
        let z = 0;
        z < 12;
        z += 1.6
    ) {

        const markingGeometry =
            new THREE.BoxGeometry(
                0.12,
                0.02,
                0.7
            );

        const marking =
            new THREE.Mesh(
                markingGeometry,
                markingMaterial
            );

        marking.position.set(
            0,
            -0.72,
            z
        );

        campus.add(marking);
    }


    /* =====================================================
       TREE FUNCTION
    ===================================================== */

    function createTree(
        x,
        z,
        scale = 1
    ) {

        const tree =
            new THREE.Group();


        const trunkGeometry =
            new THREE.CylinderGeometry(
                0.16,
                0.22,
                1.5,
                8
            );

        const trunkMaterial =
            new THREE.MeshStandardMaterial({
                color: 0x6b4329
            });

        const trunk =
            new THREE.Mesh(
                trunkGeometry,
                trunkMaterial
            );

        trunk.position.y =
            0.1;

        tree.add(trunk);


        const leavesGeometry =
            new THREE.SphereGeometry(
                0.9,
                12,
                12
            );

        const leavesMaterial =
            new THREE.MeshStandardMaterial({
                color: 0x215c32,
                roughness: 1
            });

        const leaves =
            new THREE.Mesh(
                leavesGeometry,
                leavesMaterial
            );

        leaves.position.y =
            1.2;

        tree.add(leaves);


        tree.position.set(
            x,
            -0.3,
            z
        );

        tree.scale.setScalar(scale);

        campus.add(tree);

        return tree;
    }


    /* Trees */

    createTree(-6, 2, 1.2);
    createTree(6, 2, 1.1);

    createTree(-6, -1, .9);
    createTree(6, -1, .9);

    createTree(-6, -4, 1.3);
    createTree(6, -4, 1.2);

    createTree(-3.8, -5, .8);
    createTree(3.8, -5, .8);


    /* =====================================================
       LAMP POSTS
    ===================================================== */

    function createLamp(x, z) {

        const lamp =
            new THREE.Group();


        const poleGeometry =
            new THREE.CylinderGeometry(
                0.035,
                0.05,
                1.8,
                8
            );

        const pole =
            new THREE.Mesh(
                poleGeometry,
                darkMaterial
            );

        pole.position.y =
            0.1;

        lamp.add(pole);


        const lightGeometry =
            new THREE.SphereGeometry(
                0.12,
                12,
                12
            );

        const lightMaterial =
            new THREE.MeshStandardMaterial({
                color: 0xffd66b,
                emissive: 0xffa800,
                emissiveIntensity: 2
            });

        const light =
            new THREE.Mesh(
                lightGeometry,
                lightMaterial
            );

        light.position.y =
            1;

        lamp.add(light);


        lamp.position.set(
            x,
            -0.2,
            z
        );

        campus.add(lamp);
    }


    createLamp(-3, 5);
    createLamp(3, 5);
    createLamp(-4.5, 0);
    createLamp(4.5, 0);


    /* =====================================================
       FLOATING BOOK
    ===================================================== */

    const bookGroup =
        new THREE.Group();

    const bookGeometry =
        new THREE.BoxGeometry(
            1.6,
            0.18,
            1.1
        );

    const bookMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x7b0d16,
            roughness: .45
        });

    const book =
        new THREE.Mesh(
            bookGeometry,
            bookMaterial
        );

    bookGroup.add(book);


    const pageGeometry =
        new THREE.BoxGeometry(
            1.4,
            0.05,
            .95
        );

    const pageMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xf4eee2
        });

    const pages =
        new THREE.Mesh(
            pageGeometry,
            pageMaterial
        );

    pages.position.y =
        .12;

    bookGroup.add(pages);


    bookGroup.position.set(
        5,
        2.8,
        1
    );

    bookGroup.rotation.set(
        .25,
        -.3,
        -.2
    );

    scene.add(bookGroup);


    /* =====================================================
       GRADUATION CAP
    ===================================================== */

    const capGroup =
        new THREE.Group();


    const capGeometry =
        new THREE.ConeGeometry(
            .7,
            .18,
            4
        );

    const capMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            metalness: .6,
            roughness: .3
        });

    const cap =
        new THREE.Mesh(
            capGeometry,
            capMaterial
        );

    cap.rotation.y =
        Math.PI / 4;

    capGroup.add(cap);


    const capTopGeometry =
        new THREE.BoxGeometry(
            .12,
            .5,
            .12
        );

    const capTop =
        new THREE.Mesh(
            capTopGeometry,
            capMaterial
        );

    capTop.position.y =
        .35;

    capGroup.add(capTop);


    capGroup.position.set(
        -5,
        2.2,
        1
    );

    scene.add(capGroup);


    /* =====================================================
       PARTICLES
    ===================================================== */

    const particleCount =
        window.innerWidth < 600
            ? 350
            : 850;


    const particleGeometry =
        new THREE.BufferGeometry();


    const particlePositions =
        new Float32Array(
            particleCount * 3
        );


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        particlePositions[i * 3] =
            (Math.random() - .5) * 25;

        particlePositions[i * 3 + 1] =
            (Math.random() - .5) * 15;

        particlePositions[i * 3 + 2] =
            (Math.random() - .5) * 18;

    }


    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            particlePositions,
            3
        )
    );


    const particleMaterial =
        new THREE.PointsMaterial({
            color: 0xffffff,
            size:
                window.innerWidth < 600
                    ? .025
                    : .035,
            transparent: true,
            opacity: .5
        });


    const particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );

    scene.add(particles);


    /* =====================================================
       MOUSE / TOUCH
    ===================================================== */

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;


    document.addEventListener(
        "mousemove",
        event => {

            targetX =
                (event.clientX /
                    window.innerWidth -
                    .5);

            targetY =
                (event.clientY /
                    window.innerHeight -
                    .5);

        }
    );


    document.addEventListener(
        "touchmove",
        event => {

            if (
                !event.touches ||
                !event.touches[0]
            ) {
                return;
            }

            targetX =
                event.touches[0].clientX /
                window.innerWidth -
                .5;

            targetY =
                event.touches[0].clientY /
                window.innerHeight -
                .5;

        },
        {
            passive: true
        }
    );


    /* =====================================================
       ANIMATION
    ===================================================== */

    const clock =
        new THREE.Clock();


    function animate() {

        requestAnimationFrame(
            animate
        );


        const time =
            clock.getElapsedTime();


        /* Camera smoothing */

        currentX +=
            (targetX - currentX) *
            .025;

        currentY +=
            (targetY - currentY) *
            .025;


        camera.position.x =
            8 +
            currentX * 1.2;


        camera.position.y =
            4.5 -
            currentY * .8;


        camera.lookAt(
            0,
            2,
            0
        );


        /* Campus movement */

        campus.rotation.y =
            Math.sin(time * .12) *
            .025;


        /* Floating book */

        bookGroup.rotation.y =
            time * .35;

        bookGroup.position.y =
            2.8 +
            Math.sin(time * 1.2) *
            .25;


        /* Graduation cap */

        capGroup.rotation.y =
            -time * .4;

        capGroup.position.y =
            2.2 +
            Math.cos(time * 1.1) *
            .3;


        /* Particles */

        particles.rotation.y =
            time * .015;

        particles.rotation.x =
            Math.sin(time * .08) *
            .03;


        renderer.render(
            scene,
            camera
        );

    }


    animate();


    /* =====================================================
       RESIZE
    ===================================================== */

    window.addEventListener(
        "resize",
        () => {

            camera.aspect =
                window.innerWidth /
                window.innerHeight;

            camera.updateProjectionMatrix();


            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

        }
    );


    /* =====================================================
       STAT COUNTERS
    ===================================================== */

    const stats =
        document.querySelectorAll(
            ".stat strong"
        );


    if (stats.length) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                !entry.isIntersecting
                            ) {
                                return;
                            }


                            const target =
                                Number(
                                    entry
                                        .target
                                        .dataset
                                        .target
                                );


                            let value = 0;


                            const timer =
                                setInterval(
                                    () => {

                                        value +=
                                            Math.ceil(
                                                target /
                                                50
                                            );


                                        if (
                                            value >=
                                            target
                                        ) {

                                            value =
                                                target;

                                            clearInterval(
                                                timer
                                            );

                                        }


                                        entry
                                            .target
                                            .textContent =
                                            value;

                                    },
                                    30
                                );


                            observer.unobserve(
                                entry.target
                            );

                        }
                    );

                },
                {
                    threshold: .5
                }
            );


        stats.forEach(
            stat => {
                observer.observe(stat);
            }
        );

    }


    /* =====================================================
       CARD TILT
    ===================================================== */

    const cards =
        document.querySelectorAll(
            ".about-card, .academic-card"
        );


    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth < 768
                ) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    (y - rect.height / 2) /
                    25;

                const rotateY =
                    (rect.width / 2 - x) /
                    25;


                card.style.transform =
                    `perspective(800px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-6px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


    /* =====================================================
       LOADER
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            setTimeout(() => {

                const loader =
                    document.getElementById(
                        "loader"
                    );

                if (loader) {
                    loader.classList.add(
                        "loaded"
                    );
                }

            }, 900);

        }
    );

});
