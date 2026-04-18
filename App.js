import React,{useEffect,useState} from "react";

export default function App(){
  const [games,setGames]=useState([]);
  const [user,setUser]=useState(null);

  useEffect(()=>{
    fetch(process.env.REACT_APP_API_URL+"/api/games")
    .then(r=>r.json())
    .then(setGames);
  },[]);

  const login=()=>{
    fetch(process.env.REACT_APP_API_URL+"/api/auth/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email:"test@test.com",password:"1234"})
    })
    .then(r=>r.json())
    .then(setUser);
  };

  const buy=(game)=>{
    fetch(process.env.REACT_APP_API_URL+"/api/orders/checkout",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({game})
    })
    .then(r=>r.json())
    .then(d=>window.location.href=d.url);
  };

  return (
    <div style={{background:"#0b0b1a",color:"white",minHeight:"100vh",padding:"20px"}}>
      <h1>🎮 POGSTORE PRO</h1>

      {!user && <button onClick={login}>Login</button>}
      {user && <p>Welcome</p>}

      {games.map(g=>(
        <div key={g._id || g.title} style={{margin:"10px",padding:"10px",background:"#1a1a2e"}}>
          <h3>{g.title}</h3>
          <p>${g.price}</p>
          <button onClick={()=>buy(g)}>Buy</button>
        </div>
      ))}
    </div>
  );
}
