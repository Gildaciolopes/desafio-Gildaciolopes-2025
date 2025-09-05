class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", favoritos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", favoritos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", favoritos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", favoritos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", favoritos: ["SKATE", "RATO"] },
    };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const pessoa1 = brinquedosPessoa1.split(",").map((b) => b.trim());
      const pessoa2 = brinquedosPessoa2.split(",").map((b) => b.trim());
      const ordem = ordemAnimais.split(",").map((a) => a.trim());

      // validação duplicados
      if (new Set(ordem).size !== ordem.length)
        return { erro: "Animal inválido" };
      if (new Set(pessoa1).size !== pessoa1.length)
        return { erro: "Brinquedo inválido" };
      if (new Set(pessoa2).size !== pessoa2.length)
        return { erro: "Brinquedo inválido" };

      // validação animais existentes
      for (let nome of ordem) {
        if (!this.animais[nome]) return { erro: "Animal inválido" };
      }

      const adotados = [];
      const contagem = { 1: 0, 2: 0 };

      const contemOrdem = (lista, favoritos, ignorarOrdem = false) => {
        if (ignorarOrdem) {
          return favoritos.every((f) => lista.includes(f));
        }
        let idx = 0;
        for (let item of lista) {
          if (item === favoritos[idx]) idx++;
          if (idx === favoritos.length) return true;
        }
        return false;
      };

      for (let animalNome of ordem) {
        const animal = this.animais[animalNome];

        const p1Ok = contemOrdem(
          pessoa1,
          animal.favoritos,
          animalNome === "Loco"
        );
        const p2Ok = contemOrdem(
          pessoa2,
          animal.favoritos,
          animalNome === "Loco"
        );

        let adotante = null;

        if (p1Ok && p2Ok) {
          // regra dos gatos: se for gato, ninguém leva
          if (animal.tipo === "gato") {
            adotante = "abrigo";
          } else {
            adotante = "abrigo"; // conflito → ninguém leva
          }
        } else if (p1Ok && contagem[1] < 3) {
          adotante = "pessoa 1";
          contagem[1]++;
        } else if (p2Ok && contagem[2] < 3) {
          adotante = "pessoa 2";
          contagem[2]++;
        } else {
          adotante = "abrigo";
        }

        // regra do Loco: precisa ter companhia
        if (animalNome === "Loco" && adotante !== "abrigo") {
          if (!adotados.some((a) => a.split(" - ")[1] === adotante)) {
            adotante = "abrigo";
          }
        }

        adotados.push(`${animalNome} - ${adotante}`);
      }

      return { lista: adotados.sort() };
    } catch (e) {
      return { erro: "Erro inesperado" };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
