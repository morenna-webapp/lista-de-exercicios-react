function InputTempoReal() {
  const [texto, setTexto] = useState('');


  return (
    <div>
      <h2>Titulo</h2>
      <input
      type="text"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Digite algo..."/>
      <p>Você digitou: {texto.toUpperCase()}</p>
    </div>
  );
}


export default InputTempoReal;


