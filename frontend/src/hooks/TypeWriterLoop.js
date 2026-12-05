import { useState, useEffect } from 'react';

function TypeWriterLoop(frases, velocidadeDigitar = 150, velocidadeApagar = 100, pausa = 2500) {
  const [textoExibido, setTextoExibido] = useState('');
  const [fraseIndex, setFraseIndex] = useState(0);
  const [apagando, setApagando] = useState(false);
  
  useEffect(() => {
    const fraseAtual = frases[fraseIndex];
    const velocidade = apagando ? velocidadeApagar : velocidadeDigitar;

    const timeout = setTimeout(() => {
      if (!apagando) {
        const novoTexto = fraseAtual.substring(0, textoExibido.length + 1);
        setTextoExibido(novoTexto);

        if (novoTexto === fraseAtual) {
          setTimeout(() => setApagando(true), pausa);
        }
      } else {
        const novoTexto = fraseAtual.substring(0, textoExibido.length - 1);
        setTextoExibido(novoTexto);

        if (novoTexto.length === 1) {
          setApagando(false);
          setFraseIndex((prev) => (prev + 1) % frases.length);
        }
      }
    }, velocidade);

    return () => clearTimeout(timeout);
  }, [textoExibido, apagando, fraseIndex, frases, velocidadeDigitar, velocidadeApagar, pausa]);

  return textoExibido;
}

export default TypeWriterLoop;