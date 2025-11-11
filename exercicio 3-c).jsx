function MeuRestaurante() {
  const pratos = [
    { nome:'Papas fritas' , preco: 32.90, descricao:'Batatas fritas no oleo'},
    { nome:'lasanha' , preco: 45.50, descricao:'lasanha 4 queijos'},
    { nome:'torta de limão' , preco: 28.00, descricao:'sobremesa'},
    { nome:'pavê' , preco: 38.70, descricao:'sabor chocolate'}
  ];




  return(
    <div>
      <h1>Cardápio do Restaurante</h1>
      <div className = "menu-grid">
        {pratos.map((prato, index) => (
        <div key = {index} className = "prato-card">
          <h3>{prato.nome}</h3>
          <p className="preco">R$ {prato.preco.toFixed(2)}</p>
          <p className="descricao">{prato.descricao}</p>
        </div>
        ))}




      </div>
    </div>
  );
}




export default MeuRestaurante;




















