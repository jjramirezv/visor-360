import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useTexture, Html } from '@react-three/drei';
import * as THREE from 'three';

function PuntoInteres({ posicion, titulo, descripcion }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <Html position={posicion} center>
      <div className="hotspot-container">
        
        <button 
          className="hotspot-boton"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? 'x' : '+'}
        </button>
        
        {abierto && (
          <div className="hotspot-info">
            <h4 style={{ margin: '0 0 5px 0' }}>{titulo}</h4>
            <p style={{ margin: 0, fontSize: '14px' }}>{descripcion}</p>
          </div>
        )}
        
      </div>
    </Html>
  );
}
function EsferaPanoramica() {
  const textura = useTexture('/sala-360-2.jpg');

  return (
    <mesh>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial 
        map={textura} 
        side={THREE.BackSide} 
      />
    </mesh>
  );
}

// Componente principal de la aplicación
function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 0.1] }}>
        
        <Suspense fallback={null}>
          <EsferaPanoramica />
        </Suspense>

        <PuntoInteres 
          posicion={[-10, -300, 200]} 
          titulo="Piso Laminado" 
          descripcion="Madera de roble con resistencia al agua." 
        />
        
        <PuntoInteres 
          posicion={[130, 40, -100]} 
          titulo="Ventanas Termopanel" 
          descripcion="Aislamiento acústico y térmico superior." 
        />

        <PuntoInteres 
          posicion={[0, -100, -100]} 
          titulo="Sillon premium" 
          descripcion="Comodo y adaptable como cama"
        />

        <PuntoInteres 
          posicion={[-920, -350, -100]} 
          titulo="Horno" 
          descripcion="Permite calentar todo"
        />

        <PuntoInteres 
          posicion={[-810, -370, 410]} 
          titulo="Puerta de madera" 
          descripcion="Robusta y ecoamigable"
        />

        <PuntoInteres 
          posicion={[-210, -100, 410]} 
          titulo="Caño" 
          descripcion="Hecho de mármol"
        />

        <PuntoInteres 
          posicion={[900, -100, 410]} 
          titulo="Área libre" 
          descripcion="Para compartir las chelas"
        />


        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          enableDamping={true}
          rotateSpeed={-0.5}
        />
        
      </Canvas>
    </div>
  );
}

export default App;