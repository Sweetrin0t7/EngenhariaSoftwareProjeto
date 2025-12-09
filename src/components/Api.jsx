import axios from "axios";
import api from "../services/api";

useEffect(() => {
  axios.get("http://localhost:3000/api/ride")
    .then((res) => setProdutos(res.data))
    .catch((err) => console.error(err));
}, []);


axios.post("http://localhost:3000/api/ride", {
  nome: "Camiseta",
  preco: 59.90
})
.then(res => console.log(res.data))
.catch(err => console.error(err));

useEffect(() => {
  api.get("/api/ride").then(res => setRide(res.data));
}, []);

axios.get(`${process.env.REACT_APP_API_URL}/api/ride`)
