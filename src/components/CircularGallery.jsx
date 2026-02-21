
import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image, Float, MeshDistortMaterial, Environment, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";
import "./CircularGallery.css";

import image1 from "../assets/image1.png";
import hero1 from "../assets/hero1.jpg";

// Custom shader for bending and cinematic effects
const GalleryItem = ({ url, index, count, radius, bend, borderRadius, scrollSpeed }) => {
    const ref = useRef();
    const autoOffset = useRef(0);
    const [hovered, setHovered] = useState(false);

    // Magnetic tilt values
    const tiltX = useRef(0);
    const tiltY = useRef(0);

    useFrame((state, delta) => {
        // 1. Smooth Auto-Rotation
        autoOffset.current += delta * 0.012 * (scrollSpeed || 1);
        const angle = (index / count) * Math.PI * 2 + autoOffset.current * Math.PI * 2;

        // 2. Elliptical Path for more dynamic depth
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * (radius * 1.5); // Deeper Z for better perspective
        const y = Math.sin(angle * 2.5) * 0.35 + (hovered ? 0.2 : 0);

        ref.current.position.lerp(new THREE.Vector3(x, y, z), 0.1);

        // 3. Look at center but add mouse-based magnetic tilt
        const mouseX = state.mouse.x * 0.5;
        const mouseY = state.mouse.y * 0.5;

        if (hovered) {
            tiltX.current = THREE.MathUtils.lerp(tiltX.current, mouseY, 0.1);
            tiltY.current = THREE.MathUtils.lerp(tiltY.current, -mouseX, 0.1);
        } else {
            tiltX.current = THREE.MathUtils.lerp(tiltX.current, 0, 0.05);
            tiltY.current = THREE.MathUtils.lerp(tiltY.current, 0, 0.05);
        }

        ref.current.lookAt(0, 0, 0);
        ref.current.rotation.x += tiltX.current;
        ref.current.rotation.y += tiltY.current;

        // 4. Advanced Visual Processing (Focus/Blur/Scale)
        // Normalized distance from camera (front is around Z=radius*1.5, back is Z=-radius*1.5)
        const depth = (z + radius * 1.5) / (3 * radius); // 0 to 1
        const focusFactor = Math.pow(depth, 4); // Aggressive front-loading

        // Scale scaling
        const s = (4 + focusFactor * 2.5) * (hovered ? 1.15 : 1);
        ref.current.scale.lerp(new THREE.Vector3(s, s * 1.4, 1), 0.1);

        // Material Updates
        if (ref.current.material) {
            // Fade out back items dramatically
            ref.current.material.opacity = THREE.MathUtils.lerp(0.1, 1, focusFactor);
            // Desaturate back items (can be simulated with color tinting in standard shaders)
            const tint = THREE.MathUtils.lerp(0.4, 1, focusFactor);
            ref.current.material.color.setRGB(tint, tint, tint);

            // "Bend" simulation using scale and rotation is good, 
            // but we can also use a slight wobble/distortion on hover
        }
    });

    return (
        <Image
            ref={ref}
            url={url}
            transparent
            radius={borderRadius}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            segments={20} // Higher segments for potential vertex distortion
        />
    );
};

const BackgroundSilk = () => {
    const meshRef = useRef();
    const { viewport } = useThree();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.material.distort = 0.4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group position={[0, 0, -10]}>
            <mesh ref={meshRef}>
                <planeGeometry args={[viewport.width * 3, viewport.height * 3, 32, 32]} />
                <MeshDistortMaterial
                    color="#08080c"
                    speed={1.5}
                    distort={0.4}
                    radius={1}
                />
            </mesh>
            {/* Ambient accent glows */}
            <mesh position={[-10, 5, -2]}>
                <sphereGeometry args={[5, 32, 32]} />
                <meshBasicMaterial color="#4a3aff" transparent opacity={0.05} />
            </mesh>
            <mesh position={[10, -5, -2]}>
                <sphereGeometry args={[5, 32, 32]} />
                <meshBasicMaterial color="#ff0080" transparent opacity={0.03} />
            </mesh>
        </group>
    );
};

const CircularGallery = ({
    items = [image1, hero1, image1, hero1, image1, hero1, image1, hero1],
    bend = 1,
    textColor = "#ffffff",
    borderRadius = 0.15,
    scrollSpeed = 1.25,
}) => {
    const radius = 9;

    return (
        <div className="circular-gallery-wrapper">
            <Canvas camera={{ position: [0, 0, 18], fov: 28 }} dpr={[1, 2]}>
                <color attach="background" args={['#020204']} />
                <fog attach="fog" args={['#020204', 15, 30]} />

                <BackgroundSilk />

                {/* Global floating drift */}
                <Float speed={2} rotationIntensity={0.25} floatIntensity={0.6}>
                    <group>
                        {items.map((url, i) => (
                            <GalleryItem
                                key={i}
                                url={url}
                                index={i}
                                count={items.length}
                                radius={radius}
                                bend={bend}
                                borderRadius={borderRadius}
                                scrollSpeed={scrollSpeed}
                            />
                        ))}
                    </group>
                </Float>

                <ambientLight intensity={0.4} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            </Canvas>

            {/* Premium UI Layout */}
            <div className="gallery-ui-container">
                <div className="brand-tag">EventDoor Exclusive</div>
                <h1 className="ultra-headline">
                    Elevate <br />
                    <span className="glow-text">The Experience</span>
                </h1>
                <p className="description-text">
                    Discovery, Booking, and Management of World-Class Events.
                </p>

                <div className="scroll-indicator">
                    <div className="line"></div>
                    <span>DREAM BIG</span>
                </div>
            </div>

            <div className="vignette-final"></div>
        </div>
    );
};

export default CircularGallery;
