'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from './SiteHeader';
import { useStoredLang } from '@/utils/security';

export default function OwnershipEssay() {
  const [lang] = useStoredLang();
  const pt = lang === 'pt';
  return (
    <div id="top">
      <SiteHeader />
      <main className="essay frame">
        <Link className="text-link" href="/#about">
          <ArrowLeft size={16} />
          {pt ? 'Portfólio' : 'Portfolio'}
        </Link>
        <article>
          <p className="accent-label">André Victor</p>
          <h1>
            {pt ? 'Quem mantém o sistema depois?' : 'Who maintains it next?'}
          </h1>
          <p>
            {pt
              ? 'Gosto da parte do desenvolvimento que começa com uma pergunta mal definida. Antes de abrir o editor, tento entender quem vai usar a solução, que decisão essa pessoa precisa tomar e o que acontece se o software errar.'
              : 'I like the part of development that begins with a loosely defined question. Before opening an editor, I want to know who will use the software, what decision they need to make and what happens if it gets the answer wrong.'}
          </p>
          <p>
            {pt
              ? 'No Axiom, essa pergunta mudou o que conta como uma boa resposta. Quem consulta uma política interna precisa encontrar o trecho que sustenta a orientação. Por isso, o assistente cita o documento e consegue dizer quando a evidência é insuficiente. Essa escolha também dá a quem mantém o sistema algo concreto para testar.'
              : 'In Axiom, that question changed what counts as a good answer. Someone looking up an internal policy needs to find the passage behind the advice. The assistant cites the document and can say when the evidence is insufficient. That gives the next maintainer something concrete to test.'}
          </p>
          <p>
            {pt
              ? 'No GEAR, meu TCC em Sistemas de Informação no IFBA, olhei para a mesma questão pelo lado das equipes pequenas. Quando chega um pedido urgente, alguém precisa decidir o que sai da fila e deixar o motivo acessível ao restante da equipe.'
              : 'In GEAR, my undergraduate research in Information Systems at IFBA, I looked at the same question from the perspective of small teams. When an urgent request arrives, someone has to decide what leaves the queue and make the reason visible to their teammates.'}
          </p>
          <p>
            {pt
              ? 'É assim que entendo ownership. Acompanhar o problema até o uso real, registrar as decisões difíceis e deixar testes que outra pessoa consiga executar. Uma boa entrega também aparece na autonomia de quem assume a próxima mudança.'
              : 'That is what ownership means to me. Follow the problem into real use, record the difficult decisions and leave tests someone else can run. I judge a handoff by how independently the next person can make a change.'}
          </p>
          <Link className="text-link" href="/#contact">
            {pt ? 'Entrar em contato' : 'Get in touch'} →
          </Link>
        </article>
      </main>
    </div>
  );
}
