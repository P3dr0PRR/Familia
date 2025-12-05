import { Filter, ChevronUp } from "lucide-react";
import React, { useState } from "react";
import { Todos } from "./integrantes/todos.jsx";

const App = () => {
  const [integrantes, setIntegrantes] = useState([
    {
      tipo: "Pai",
      grupo: "Pais",
      nome: "Sebastião",
      img: "/imgs/pai.png",
      info: false,
    },
    {
      tipo: "Mãe",
      grupo: "Pais",
      nome: "Luciene",
      img: "/imgs/mae.png",
      info: false,
    },
    {
      tipo: "Caçula",
      grupo: "Irmãos",
      nome: "Theo",
      img: "/imgs/theo.png",
      info: false,
    },
    {
      tipo: "Primogenito",
      grupo: "Irmãos",
      nome: "Pedro",
      img: "/imgs/pedro.png",
      info: false,
    },
    {
      tipo: "Avó",
      nome: "Geralda",
      grupo: "Avós",
      img: "/imgs/vo.png",
      info: false,
    },
  ]);

  const [pessoaSelecionada, setPessoaSelecionada] = useState("inicio");

  const toggleInfo = (nome) => {
    setIntegrantes((prev) =>
      prev.map((integrante) =>
        integrante.nome === nome
          ? { ...integrante, info: !integrante.info }
          : integrante
      )
    );
  };

  const integrantesFiltrados = integrantes
    .filter((integrante) => {
      if (pessoaSelecionada === "Todos") return true;
      if (pessoaSelecionada === "inicio") return false;
      return (
        integrante.tipo === pessoaSelecionada ||
        integrante.grupo === pessoaSelecionada
      );
    })
    .map((integrante) => (
      <div
        key={integrante.nome}
        className="p-6 flex flex-col items-center bg-white/40 rounded-lg shadow-md m-2 h-auto w-[23rem] hover:scale-105 transition-transform duration-300"
      >
        <img
          className="rounded-md w-full h-64 object-cover"
          src={integrante.img}
          alt={integrante.nome}
        />
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center justify-center flex-col mt-2">
            <h2 className="text-xl font-bold">{integrante.nome}</h2>
            <h3 className="text-sm">
              Integrante do grupo:{" "}
              <span className="font-bold">{integrante.grupo}</span>
            </h3>
          </div>

          <button
            className="cursor-pointer flex items-center gap-2 mt-3 hover:text-blue-700 transition-colors"
            onClick={() => toggleInfo(integrante.nome)}
          >
            {integrante.info ? "Saber menos" : "Saber mais..."}
            <ChevronUp
              className={`transition-transform duration-300 ${
                integrante.info ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>

          {integrante.info && (
            <div
              className={`mt-2 w-full md:max-w-[32rem] ${integrante.info ? "" : "hidden"}`}
            >
              <Todos tipo={integrante.tipo} />
            </div>
          )}
        </div>
      </div>
    ));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-cyan-500 to-blue-500 p-6">
      <div className="flex flex-col items-center justify-center bg-white/40 p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl italic font-bold">Minha Família</h1>
        <div className="mt-4 mb-4 grid grid-cols-3 gap-4 items-center text-sm">
          <button
            className={`${
              pessoaSelecionada === "Todos"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-y-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Todos")}
          >
            Todos
          </button>
          <button
            className={`${
              pessoaSelecionada === "Pais"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Pais")}
          >
            Pais
          </button>
          <button
            className={`${
              pessoaSelecionada === "Pai"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Pai")}
          >
            Pai
          </button>
          <button
            className={`${
              pessoaSelecionada === "Mãe"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Mãe")}
          >
            Mãe
          </button>
          <button
            className={`${
              pessoaSelecionada === "Irmãos"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Irmãos")}
          >
            Filhos
          </button>
          <button
            className={`${
              pessoaSelecionada === "Caçula"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Caçula")}
          >
            Caçula
          </button>
          <button
            className={`${
              pessoaSelecionada === "Primogenito"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Primogenito")}
          >
            Primogenito
          </button>
          <button
            className={`${
              pessoaSelecionada === "Avó"
                ? "bg-white/80 text-lg font-semibold"
                : "bg-white/40"
            } hover:scale-110 transition-transform duration-300 p-1 rounded-md font-semibold`}
            onClick={() => setPessoaSelecionada("Avó")}
          >
            Avó
          </button>
        </div>
        {pessoaSelecionada === "inicio" && (
          <div className="text-center text-sm mt-4 cursor-default w-[23rem]">
            <h3 className="text-2xl mb-3">
              Uma família construída com carinho, guiada pela união e
              fortalecida pelos momentos especiais que compartilhamos. Aqui,
              cada história importa.
            </h3>
            <p className="w-full text-center flex items-center justify-center">
              Selecione um filtro acima para ver os integrantes da família.
            </p>
          </div>
        )}
        <div className="flex flex-wrap justify-center">
          {integrantesFiltrados}
        </div>
      </div>
      <footer className="text-center text-sm text-stone-600 mt-4 cursor-default">
        &copy; 2025 desenvolvido por Pedro Paulo
      </footer>
    </div>
  );
};

export default App;
