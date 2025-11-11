function Cofre(){
  const[abrir, setAbrir] = useState(false);
  const itens = ['Album da taylor swift', 'Album da Addison Rae'];
 
  return(
  <div>
    <button onClick={() => setAbrir (!abrir)}>
      {abrir ? 'Cofre Aberto 🔓' : 'Cofre Trancado 🔒'}
    </button>
    {abrir && <ul>
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>}
  </div>


  );
}


export default Cofre;







