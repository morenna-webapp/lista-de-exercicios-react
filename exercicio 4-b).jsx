function CartaoLivro({titulo, autor, ano, genero}){  
  return(
    <div>
      <h2>{titulo}</h2>
      <p><strong>Autor: </strong>{autor}</p>
      <p><strong>Ano: </strong>{ano}</p>
      <p><strong>Gênero: </strong>{genero}</p>
    </div>
  );
}


function App() {
  return (
    <div>
      <CartaoLivro titulo = "Orgulho & Preconceito" autor = "Jane Austen" ano = {1813} genero = "romance"/>
    </div>
  );
}


export default App;






















