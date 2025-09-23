import "./style.css";
import Trash from "../../assets/trash.webp";

function Home() {
  const users = [
    {
      id: "12ssdffg",
      name: "Rodolfo",
      age: 33,
      email: "rod@email.com",
    },
    {
      id: "12ssddsdrdsffg",
      name: "Aline",
      age: 28,
      email: "aline@email.com",
    },
    {
      id: "187sdrdsffg",
      name: "Paulo",
      age: 66,
      email: "paulo@email.com",
    },
  ];

  return (
    <div className="container">
      <form>
        <h1> Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="E-mail" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>
      {users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome:  <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button>
            <img src={Trash} />
          </button>
        </div>
      ))}
      <div>
        <div>
          <p>Nome: </p>
          <p>Idade: </p>
          <p>Email: </p>
        </div>
        <button>
          <img src={Trash} />
        </button>
      </div>

      <div>
        <div></div>
      </div>
    </div>
  );
}

export default Home;
