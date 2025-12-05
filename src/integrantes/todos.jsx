import { Sebastião } from "./sebatiao.jsx";
import { Luciene } from "./luciene.jsx";
import { Theo } from "./theo.jsx";
import { Pedro } from "./pedro.jsx";
import { Geralda } from "./geralda.jsx";

const Todos = ({ tipo }) => {
  if (tipo === "Pai") {
    return <Sebastião />;
  } else if (tipo === "Mãe") {
    return <Luciene />;
  } else if (tipo === "Caçula") {
    return <Theo />;
  } else if (tipo === "Primogenito") {
    return <Pedro />;
  } else if (tipo === "Avó") {
    return <Geralda />;
  }
};

export { Todos };
