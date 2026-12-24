"use client";

import { useEffect } from "react";
import { iniciarMovimento } from "@/lib/movimento";

/** Liga o movimento da página e o botão do rodapé que o desliga. Único JavaScript de interface do site. */
export function Movimento() {
  useEffect(() => {
    let parar = iniciarMovimento();
    const raiz = document.documentElement.classList;
    const botao = document.querySelector<HTMLButtonElement>("[data-animacao]");
    const escrever = () => {
      if (botao) botao.textContent = raiz.contains("anima") ? "Desligar animações" : "Ligar animações";
    };
    const alternar = () => {
      parar();
      const ligada = raiz.toggle("anima");
      try {
        localStorage.setItem("animacao", ligada ? "ligada" : "desligada");
      } catch {
        // sem armazenamento, a escolha vale só para esta visita
      }
      escrever();
      parar = iniciarMovimento();
      // a página muda de altura; o botão continua à vista
      botao?.scrollIntoView({ block: "center", behavior: "instant" });
    };
    escrever();
    botao?.addEventListener("click", alternar);
    return () => {
      botao?.removeEventListener("click", alternar);
      parar();
    };
  }, []);
  return null;
}
