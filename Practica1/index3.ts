import axios from "axios"
interface Title {
    title: string
}
async function obtenerTitulosDePosts(): Promise<string[]> {
  // Tu código aquí
    try{
        const response = await axios.get<Title[]>("https://jsonplaceholder.typicode.com/posts");
        const title = response.data.map(post => "\n" + post.title);
        return title;
    }catch(error){
        console.error("No coge bien los datoz")
    }   
}
 
/*
// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });
 */

// Ejemplo con async/await (opcional, para practicar):
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}
 
ejecutarObtenerTitulos();