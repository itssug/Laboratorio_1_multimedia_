
// CONSTRUCCION DE LA ESCENA O CANVAS
// ctracion de escena
const escena = new THREE.Scene();
//inicializacion de perspectiva  (campo de vision vetircal, rel de aspecto, dist min de recorte, ditancia maxima de recorte)
//const camera= new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight,0.1, 1000) ;
// objeto que renderiza en este caso WEBgl 
const renderizador = new THREE.WebGLRenderer();
// donde aparecea (toda la pantalla)
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);

// CREACION DE CAMARA ORTOGRAFICA NO TIENE PUNTO DE FUGA  
//los objetos mantendran el mismo tamalo sin importar lo lejos 
const ancho = window.innerWidth; 
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;

//OBJETOS

// inicializa el objeto 
const geoCir = new THREE.CircleGeometry(70, 100); // forma circular 
const material = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });// material 
const circulo = new THREE.Mesh(geoCir, material);// inicializa con material y forma
circulo.position.x = -150; // posiciona a un lado izq
escena.add(circulo);

// CONO
const geoCono=new THREE.ConeGeometry(80, 150,32);
const materialCono = new THREE.MeshBasicMaterial({ color: 0x0000ff, wireframe: true });
const cono = new THREE.Mesh(geoCono, materialCono);
cono.position.x = 200; // posiciona lado der
escena.add(cono);


// animacion de todo
function animacion() {  // funcion recursiva 
    requestAnimationFrame(animacion);// se llama a si misma 
    circulo.rotation.z += 0.02;  // mueve el circulo cada que llama a la funcion
    cono.rotation.y += 0.03; // mueve al cono en el eje Y
    renderizador.render(escena, camara);
}

animacion();// llama a la funcion para ejecucion

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});