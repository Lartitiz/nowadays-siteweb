const QUESTIONS = [
  {
    q: "J’ai peur d’investir et que ça ne fonctionne pas.",
    r: "Je ne vais pas vous promettre des résultats. Ce que je peux vous promettre, c’est ce que je livre, et quand je le livre. Dès le premier échange, je vous dis franchement si je peux vous aider.",
  },
  {
    q: "Je n’ai pas le temps.",
    r: "On part de votre agenda réel. Pour la Binôme, prévoyez trois à quatre heures par semaine, parfois un peu plus au début. Si vous préférez déléguer, on fixe ensemble les moments où j’ai besoin de vous pour valider.",
  },
  {
    q: "Mon cas est particulier.",
    r: "Une coach, une coopérative d’écolieux et une association de protection animale n’ont pas les mêmes besoins. On part de votre projet, des personnes que vous voulez toucher et de vos contraintes.",
  },
  {
    q: "Je n’aime pas vendre.",
    r: "Moi non plus, si vendre veut dire forcer la main. Mais rendre visible ce que vous faites, quand ça aide vraiment les gens, c’est un service que vous leur rendez. Vous pouvez le faire avec vos mots.",
  },
];

export function Questions() {
  return (
    <section className="faq" id="questions">
      <h2>
        Vous vous dites <em>peut-être…</em>
      </h2>
      <div>
        {QUESTIONS.map(({ q, r }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
