
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars, Sphere, useTexture } from '@react-three/drei'
import * as THREE from 'three'

// ========================================
// 1. TWINKLING GLOBAL CITY LIGHTS
// ========================================

function CityLights() {
    const lightsRef = useRef()

    const { positions, phases } = useMemo(() => {
        const cities = [
            [40.7, -74], [34, -118], [41.8, -87],
            [51.5, -0.1], [48.8, 2.3], [52.5, 13.4],
            [55.7, 37.6], [19, 72.8], [28.6, 77.2],
            [31.2, 121.5], [35.7, 139.7], [22.3, 114.2],
            [1.3, 103.8], [-33.8, 151.2], [-23.5, -46.6],
            [-1.3, 36.8], [30, 31.2], [25.2, 55.3],
            [37.5, 127], [39.9, 116.4], [19.4, -99.1],
            [43.7, -79.4], [50.1, 14.4], [41.9, 12.5]
        ]

        const points = []
        const pulse = []

        cities.forEach(([latitude, longitude], cityIndex) => {
            const lat = THREE.MathUtils.degToRad(latitude)
            const lon = THREE.MathUtils.degToRad(longitude)

            for (let i = 0; i < 9; i++) {
                const spread = i === 0 ? 0 : 0.012
                const finalLat = lat + Math.sin(i * 12.3 + cityIndex) * spread
                const finalLon = lon + Math.cos(i * 8.7 + cityIndex) * spread
                const radius = 2.018

                points.push(
                    radius * Math.cos(finalLat) * Math.sin(finalLon),
                    radius * Math.sin(finalLat),
                    radius * Math.cos(finalLat) * Math.cos(finalLon)
                )

                pulse.push((cityIndex * 9 + i) * 0.73)
            }
        })

        return {
            positions: new Float32Array(points),
            phases: new Float32Array(pulse)
        }
    }, [])

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
        return geo
    }, [positions, phases])

    const material = useMemo(() => new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
            uTime: { value: 0 }
        },
        vertexShader: `
            uniform float uTime;
            attribute float aPhase;
            varying float vGlow;

            void main() {
                float pulse = 0.5 + 0.5 * sin(uTime * 2.5 + aPhase);
                vGlow = pulse;

                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                gl_PointSize = 3.0 + pulse * 5.0;
            }
        `,
        fragmentShader: `
            varying float vGlow;

            void main() {
                float d = distance(gl_PointCoord, vec2(0.5));
                float glow = 1.0 - smoothstep(0.08, 0.5, d);

                vec3 color = mix(
                    vec3(0.12, 0.55, 1.0),
                    vec3(0.55, 0.88, 1.0),
                    vGlow
                );

                gl_FragColor = vec4(
                    color,
                    glow * (0.45 + vGlow * 0.55)
                );
            }
        `
    }), [])

    useFrame((state) => {
        if (lightsRef.current) {
            lightsRef.current.material.uniforms.uTime.value =
                state.clock.elapsedTime
        }
    })

    return <points ref={lightsRef} geometry={geometry} material={material} />
}

// ========================================
// 2. DIGITAL GLOBAL NETWORK
// ========================================

function DigitalNetwork() {
    const networkRef = useRef()

    const geometry = useMemo(() => {
        const cities = [
            [40.7, -74], [51.5, -0.1], [19, 72.8],
            [35.7, 139.7], [1.3, 103.8], [-33.8, 151.2],
            [48.8, 2.3], [31.2, 121.5], [19.4, -99.1],
            [-23.5, -46.6]
        ]

        const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4],
            [4, 5], [0, 8], [1, 6], [6, 7],
            [2, 7], [8, 9], [9, 0], [4, 3]
        ]

        const toPoint = ([latitude, longitude], radius) => {
            const lat = THREE.MathUtils.degToRad(latitude)
            const lon = THREE.MathUtils.degToRad(longitude)

            return new THREE.Vector3(
                radius * Math.cos(lat) * Math.sin(lon),
                radius * Math.sin(lat),
                radius * Math.cos(lat) * Math.cos(lon)
            )
        }

        const positions = []

        connections.forEach(([start, end]) => {
            const a = toPoint(cities[start], 2.025)
            const b = toPoint(cities[end], 2.025)

            const middle = a.clone().add(b).multiplyScalar(0.5)
            middle.normalize().multiplyScalar(2.22)

            const curve = new THREE.QuadraticBezierCurve3(a, middle, b)
            const points = curve.getPoints(40)

            for (let i = 1; i < points.length; i++) {
                positions.push(
                    points[i - 1].x, points[i - 1].y, points[i - 1].z,
                    points[i].x, points[i].y, points[i].z
                )
            }
        })

        const geo = new THREE.BufferGeometry()
        geo.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        )

        return geo
    }, [])

    useFrame((state) => {
        if (networkRef.current) {
            networkRef.current.material.opacity =
                0.28 + Math.sin(state.clock.elapsedTime * 1.8) * 0.12
        }
    })

    return (
        <lineSegments ref={networkRef} geometry={geometry}>
            <lineBasicMaterial
                color="#45baff"
                transparent
                opacity={0.4}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </lineSegments>
    )
}

// ========================================
// 3. FLOATING ENERGY PARTICLES
// ========================================

function EnergyParticles() {
    const particlesRef = useRef()

    const geometry = useMemo(() => {
        const positions = []
        const count = 180

        for (let i = 0; i < count; i++) {
            const y = 1 - (i / (count - 1)) * 2
            const radius = Math.sqrt(1 - y * y)
            const angle = i * 2.39996

            positions.push(
                2.25 * radius * Math.cos(angle),
                2.25 * y,
                2.25 * radius * Math.sin(angle)
            )
        }

        const geo = new THREE.BufferGeometry()
        geo.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        )

        return geo
    }, [])

    useFrame((state, delta) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y += delta * 0.035
            particlesRef.current.rotation.x =
                Math.sin(state.clock.elapsedTime * 0.15) * 0.08
        }
    })

    return (
        <points ref={particlesRef} geometry={geometry}>
            <pointsMaterial
                color="#55caff"
                size={0.025}
                transparent
                opacity={0.75}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    )
}

// ========================================
// 4. ORBITAL RINGS + SATELLITE BEACONS
// ========================================

function OrbitalSystem() {
    const orbitRef = useRef()
    const satelliteRef = useRef()
    const secondSatelliteRef = useRef()

    useFrame((state, delta) => {
        if (orbitRef.current) {
            orbitRef.current.rotation.y += delta * 0.12
        }

        if (satelliteRef.current) {
            satelliteRef.current.rotation.y += delta * 0.55
        }

        if (secondSatelliteRef.current) {
            secondSatelliteRef.current.rotation.y -= delta * 0.38
        }
    })

    return (
        <group ref={orbitRef}>

            <mesh rotation={[Math.PI / 2.5, 0, 0]}>
                <torusGeometry args={[2.65, 0.009, 8, 180]} />
                <meshBasicMaterial
                    color="#299fff"
                    transparent
                    opacity={0.75}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            <mesh rotation={[Math.PI / 3, Math.PI / 3, 0]}>
                <torusGeometry args={[2.85, 0.005, 8, 180]} />
                <meshBasicMaterial
                    color="#75d5ff"
                    transparent
                    opacity={0.38}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            <mesh rotation={[Math.PI / 1.8, -Math.PI / 4, 0]}>
                <torusGeometry args={[2.48, 0.004, 8, 180]} />
                <meshBasicMaterial
                    color="#0874ff"
                    transparent
                    opacity={0.42}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            <group ref={satelliteRef}>
                <mesh position={[2.65, 0, 0]}>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshBasicMaterial
                        color="#a8eaff"
                        toneMapped={false}
                    />
                </mesh>

                <pointLight
                    position={[2.65, 0, 0]}
                    color="#168fff"
                    intensity={1.8}
                    distance={1.2}
                />
            </group>

            <group ref={secondSatelliteRef}>
                <mesh position={[-2.85, 0, 0]}>
                    <sphereGeometry args={[0.028, 16, 16]} />
                    <meshBasicMaterial
                        color="#ffffff"
                        toneMapped={false}
                    />
                </mesh>
            </group>

        </group>
    )
}

// ========================================
// 5. PULSING ENERGY HALO
// ========================================

function EnergyHalo() {
    const haloRef = useRef()
    const materialRef = useRef()

    useFrame((state) => {
        const pulse = Math.sin(state.clock.elapsedTime * 1.5) * 0.035

        if (haloRef.current) {
            haloRef.current.scale.setScalar(1 + pulse)
        }

        if (materialRef.current) {
            materialRef.current.opacity =
                0.3 + (Math.sin(state.clock.elapsedTime * 1.5) + 1) * 0.12
        }
    })

    return (
        <mesh ref={haloRef}>
            <torusGeometry args={[2.16, 0.012, 8, 160]} />
            <meshBasicMaterial
                ref={materialRef}
                color="#3daaff"
                transparent
                opacity={0.4}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </mesh>
    )
}

// ========================================
// 6. MAIN LIVING PLANET
// ========================================

function Globe() {
    const earthRef = useRef()

    const texture = useTexture(
        'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
    )

    useFrame((state, delta) => {
        if (earthRef.current) {
            earthRef.current.rotation.y += delta * 0.10
        }
    })

    return (
        <group ref={earthRef}>

            <mesh>
                <sphereGeometry args={[2, 128, 128]} />
                <meshStandardMaterial
                    map={texture}
                    roughness={0.85}
                    metalness={0.05}
                    emissive="#123d68"
                    emissiveIntensity={0.22}
                />
            </mesh>

            <CityLights />

            <DigitalNetwork />

            <EnergyParticles />

            <Sphere args={[2.045, 96, 96]}>
                <meshBasicMaterial
                    color="#1689ff"
                    transparent
                    opacity={0.12}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </Sphere>

            <Sphere args={[2.15, 96, 96]}>
                <meshBasicMaterial
                    color="#1689ff"
                    transparent
                    opacity={0.09}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </Sphere>

            <EnergyHalo />

        </group>
    )
}

// ========================================
// 7. SALISH SPACE EXPERIENCE
// ========================================

export default function Earth() {
    return (
        <>
            <ambientLight intensity={1.1} />

            <directionalLight
                position={[5, 3, 5]}
                intensity={2.2}
            />

            <pointLight
                position={[-5, -2, -4]}
                intensity={2}
                color="#1689ff"
            />

            <Stars
                radius={100}
                depth={60}
                count={3000}
                factor={4}
                saturation={0}
                fade
                speed={0.8}
            />

            <Globe />

            <OrbitalSystem />
        </>
    )
}
