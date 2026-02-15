import { ArrowLeft } from 'lucide-react'

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-craft-cream">
      {/* Header */}
      <header className="bg-craft-dark text-white py-16">
        <div className="container-custom px-4">
          <a 
            href="/" 
            className="inline-flex items-center gap-2 text-wood-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Voltar ao início
          </a>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Termos de Serviço</h1>
          <p className="text-wood-300 mt-4">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>
      </header>

      {/* Content */}
      <main className="container-custom px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          
          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">1. Aceitação dos Termos</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Ao aceder e utilizar o website da Arts&Crafts e/ou ao contratar os nossos serviços, 
              aceita e concorda em cumprir estes Termos de Serviço. Se não concordar com alguma 
              parte destes termos, não deverá utilizar o nosso website ou serviços.
            </p>
            <p className="text-wood-700 leading-relaxed">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações 
              entram em vigor imediatamente após a sua publicação no website.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">2. Identificação da Empresa</h2>
            <div className="bg-wood-50 rounded-lg p-6">
              <p className="text-wood-700"><strong>Denominação:</strong> Arts&Crafts</p>
              <p className="text-wood-700"><strong>Atividade:</strong> Carpintaria e Artesanato em Madeira</p>
              <p className="text-wood-700"><strong>Morada:</strong> Sarilhos Grandes, Montijo, Portugal</p>
              <p className="text-wood-700"><strong>Email:</strong> artsecrafts@outlook.pt</p>
              <p className="text-wood-700"><strong>Telefone:</strong> +351 913 123 096</p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">3. Serviços Oferecidos</h2>
            <p className="text-wood-700 leading-relaxed mb-4">A Arts&Crafts oferece os seguintes serviços:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Fabrico de mobiliário por medida em madeira</li>
              <li>Peças decorativas artesanais</li>
              <li>Construção de estruturas para exterior (pérgolas, decks, casas de jardim)</li>
              <li>Projetos personalizados de carpintaria</li>
            </ul>
            <p className="text-wood-700 leading-relaxed mt-4">
              Todos os nossos produtos são feitos à mão com materiais de qualidade, 
              podendo existir variações naturais inerentes ao trabalho artesanal.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">4. Pedidos de Orçamento</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Os pedidos de orçamento podem ser realizados através do formulário do website, 
              email ou telefone. Após receção do pedido:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Analisaremos os requisitos do projeto</li>
              <li>Poderemos solicitar informações adicionais ou visita ao local</li>
              <li>Apresentaremos uma proposta detalhada com prazo de validade</li>
              <li>Os orçamentos são gratuitos e sem compromisso</li>
            </ul>
            <p className="text-wood-700 leading-relaxed mt-4">
              <strong>Validade:</strong> Os orçamentos são válidos por 30 dias a partir da data de emissão, 
              salvo indicação em contrário.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">5. Encomendas e Pagamentos</h2>
            
            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">5.1 Confirmação de Encomenda</h3>
            <p className="text-wood-700 leading-relaxed mb-4">
              A encomenda considera-se confirmada após:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Aceitação formal do orçamento (por escrito)</li>
              <li>Pagamento do sinal acordado (quando aplicável)</li>
            </ul>

            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">5.2 Condições de Pagamento</h3>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li><strong>Sinal:</strong> 50% do valor total no momento da confirmação</li>
              <li><strong>Restante:</strong> 50% na entrega ou conclusão do trabalho</li>
              <li>Para projetos de maior dimensão, podem ser acordados pagamentos faseados</li>
            </ul>

            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">5.3 Métodos de Pagamento</h3>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Transferência bancária</li>
              <li>MB Way</li>
              <li>Numerário (até aos limites legais)</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">6. Prazos de Execução</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Os prazos de execução são indicados no orçamento e dependem da complexidade do projeto. 
              Dada a natureza artesanal do nosso trabalho:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Os prazos são estimativas e podem sofrer alterações</li>
              <li>Serão comunicadas eventuais alterações ao prazo inicial</li>
              <li>Fatores externos (disponibilidade de materiais, condições climatéricas para trabalhos exteriores) podem afetar os prazos</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">7. Entregas e Montagem</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              <strong>Entrega:</strong> Os custos de entrega serão indicados no orçamento e dependem 
              da localização e dimensão do produto.
            </p>
            <p className="text-wood-700 leading-relaxed mb-4">
              <strong>Montagem:</strong> Quando aplicável, o serviço de montagem será incluído ou 
              orçamentado separadamente, conforme a natureza do projeto.
            </p>
            <p className="text-wood-700 leading-relaxed">
              <strong>Verificação:</strong> O cliente deverá verificar o estado do produto no momento 
              da entrega e reportar imediatamente qualquer anomalia.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">8. Garantia</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Os nossos produtos têm garantia de <strong>2 anos</strong> contra defeitos de fabrico, 
              nos termos da legislação portuguesa em vigor.
            </p>
            <p className="text-wood-700 leading-relaxed mb-4">A garantia não cobre:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Desgaste natural dos materiais</li>
              <li>Danos causados por uso inadequado ou negligência</li>
              <li>Alterações ou reparações realizadas por terceiros</li>
              <li>Variações naturais da madeira (cor, veio, textura)</li>
              <li>Danos causados por condições ambientais inadequadas</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">9. Cancelamentos e Devoluções</h2>
            
            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">9.1 Cancelamento pelo Cliente</h3>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Antes do início da produção: reembolso de 50% do sinal</li>
              <li>Durante a produção: sem direito a reembolso do sinal</li>
              <li>Para produtos personalizados, o cancelamento pode não ser possível após confirmação</li>
            </ul>

            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">9.2 Direito de Resolução</h3>
            <p className="text-wood-700 leading-relaxed">
              Para produtos por medida ou personalizados, não se aplica o direito de livre resolução 
              de 14 dias previsto na lei, conforme exceção do Decreto-Lei n.º 24/2014.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">10. Propriedade Intelectual</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Todos os conteúdos do website (textos, imagens, logótipos, designs) são propriedade 
              da Arts&Crafts ou utilizados com autorização, estando protegidos por direitos de autor.
            </p>
            <p className="text-wood-700 leading-relaxed">
              É proibida a reprodução, distribuição ou utilização comercial destes conteúdos sem 
              autorização prévia por escrito.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">11. Utilização do Website</h2>
            <p className="text-wood-700 leading-relaxed mb-4">Ao utilizar o nosso website, compromete-se a:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Fornecer informações verdadeiras e atualizadas</li>
              <li>Não utilizar o website para fins ilegais ou não autorizados</li>
              <li>Não tentar aceder a áreas restritas do website</li>
              <li>Não transmitir vírus ou código malicioso</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">12. Avaliações e Testemunhos</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Ao submeter uma avaliação ou testemunho no nosso website:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Garante que o conteúdo é verdadeiro e baseado na sua experiência real</li>
              <li>Autoriza a publicação do mesmo no website e materiais promocionais</li>
              <li>Concorda que podemos moderar ou remover conteúdos inadequados</li>
              <li>As avaliações estão sujeitas a aprovação antes da publicação</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">13. Limitação de Responsabilidade</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              A Arts&Crafts não será responsável por:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Indisponibilidade temporária do website</li>
              <li>Erros ou omissões nos conteúdos do website</li>
              <li>Danos indiretos resultantes da utilização do website</li>
              <li>Ações de terceiros que afetem o website</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">14. Resolução de Litígios</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Em caso de litígio, as partes comprometem-se a procurar uma solução amigável. 
              Caso não seja possível, o cliente pode recorrer a:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>
                <strong>Centro de Arbitragem de Conflitos de Consumo de Lisboa:</strong>{' '}
                <a href="https://www.centroarbitragemlisboa.pt" target="_blank" rel="noopener noreferrer" className="text-craft-accent hover:underline">
                  www.centroarbitragemlisboa.pt
                </a>
              </li>
              <li>
                <strong>Livro de Reclamações Online:</strong>{' '}
                <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="text-craft-accent hover:underline">
                  www.livroreclamacoes.pt
                </a>
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">15. Lei Aplicável</h2>
            <p className="text-wood-700 leading-relaxed">
              Estes Termos de Serviço são regidos pela lei portuguesa. Qualquer disputa será 
              submetida à jurisdição exclusiva dos tribunais portugueses competentes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">16. Contacto</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Para questões relacionadas com estes Termos de Serviço, contacte-nos:
            </p>
            <div className="bg-craft-accent/10 rounded-lg p-6">
              <p className="text-craft-dark"><strong>Email:</strong> artsecrafts@outlook.pt</p>
              <p className="text-craft-dark"><strong>Telefone:</strong> +351 913 123 096</p>
              <p className="text-craft-dark"><strong>Morada:</strong> Sarilhos Grandes, Montijo, Portugal</p>
            </div>
          </section>

        </div>
      </main>

      {/* Footer simples */}
      <footer className="bg-craft-dark text-white py-8">
        <div className="container-custom px-4 text-center">
          <p className="text-wood-400">© {new Date().getFullYear()} Arts&Crafts. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="/" className="text-wood-400 hover:text-white transition-colors">Início</a>
            <a href="/privacidade" className="text-wood-400 hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
