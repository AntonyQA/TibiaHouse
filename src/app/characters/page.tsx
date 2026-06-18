import { CharacterSearchForm } from "@/components/CharacterSearchForm";

export const metadata = { title: "Buscar personagem — TibiaHouse" };

export default function CharactersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl text-gold-soft">Buscar personagem</h1>
        <p className="text-sm text-parchment/60">
          Dados ao vivo via TibiaData API. Informe o nome (o mundo é detectado
          automaticamente pelo personagem).
        </p>
      </div>
      <div className="card">
        <CharacterSearchForm />
      </div>
      <div className="card text-sm text-parchment/60">
        Após a busca você verá o perfil, hunts recomendadas por level/vocação,
        criaturas de charm compatíveis e uma estimativa de evolução.
      </div>
    </div>
  );
}
