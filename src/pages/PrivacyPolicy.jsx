import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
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
          <h1 className="font-display text-4xl md:text-5xl font-bold">Política de Privacidade</h1>
          <p className="text-wood-300 mt-4">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>
      </header>

      {/* Content */}
      <main className="container-custom px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          
          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">1. Introdução</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              A Arts&Crafts ("nós", "nosso" ou "empresa") compromete-se a proteger a privacidade e os dados pessoais 
              dos visitantes do nosso website e clientes. Esta Política de Privacidade explica como recolhemos, 
              utilizamos, armazenamos e protegemos as suas informações pessoais em conformidade com o Regulamento 
              Geral sobre a Proteção de Dados (RGPD) e a legislação portuguesa aplicável.
            </p>
            <p className="text-wood-700 leading-relaxed">
              Ao utilizar o nosso website ou serviços, concorda com as práticas descritas nesta política.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">2. Responsável pelo Tratamento</h2>
            <div className="bg-wood-50 rounded-lg p-6">
              <p className="text-wood-700"><strong>Entidade:</strong> Arts&Crafts</p>
              <p className="text-wood-700"><strong>Morada:</strong> Sarilhos Grandes, Montijo, Portugal</p>
              <p className="text-wood-700"><strong>Email:</strong> artsecrafts@outlook.pt</p>
              <p className="text-wood-700"><strong>Telefone:</strong> +351 913 123 096</p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">3. Dados que Recolhemos</h2>
            <p className="text-wood-700 leading-relaxed mb-4">Podemos recolher os seguintes tipos de dados pessoais:</p>
            
            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">3.1 Dados fornecidos diretamente por si:</h3>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Nome completo</li>
              <li>Endereço de email</li>
              <li>Número de telefone</li>
              <li>Morada (quando necessário para entrega ou prestação de serviços)</li>
              <li>Mensagens e pedidos de orçamento</li>
              <li>Fotografias de projetos (quando enviadas voluntariamente)</li>
              <li>Avaliações e testemunhos</li>
            </ul>

            <h3 className="text-lg font-semibold text-craft-dark mt-6 mb-3">3.2 Dados recolhidos automaticamente:</h3>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Endereço IP</li>
              <li>Tipo de navegador e dispositivo</li>
              <li>Páginas visitadas e tempo de permanência</li>
              <li>Data e hora de acesso</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">4. Finalidades do Tratamento</h2>
            <p className="text-wood-700 leading-relaxed mb-4">Utilizamos os seus dados pessoais para:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Responder a pedidos de informação e orçamentos</li>
              <li>Prestar os nossos serviços de carpintaria e artesanato</li>
              <li>Comunicar sobre o estado dos projetos</li>
              <li>Enviar informações sobre novos produtos ou serviços (apenas com consentimento)</li>
              <li>Melhorar o nosso website e serviços</li>
              <li>Cumprir obrigações legais e fiscais</li>
              <li>Publicar testemunhos e avaliações (apenas com autorização expressa)</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">5. Base Legal do Tratamento</h2>
            <p className="text-wood-700 leading-relaxed mb-4">O tratamento dos seus dados baseia-se nas seguintes bases legais:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li><strong>Execução de contrato:</strong> quando necessário para prestar os serviços solicitados</li>
              <li><strong>Consentimento:</strong> para envio de comunicações de marketing e publicação de testemunhos</li>
              <li><strong>Interesse legítimo:</strong> para melhorar os nossos serviços e website</li>
              <li><strong>Obrigação legal:</strong> para cumprimento de obrigações fiscais e legais</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">6. Partilha de Dados</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Não vendemos, alugamos ou partilhamos os seus dados pessoais com terceiros para fins de marketing. 
              Podemos partilhar dados apenas com:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li>Fornecedores de serviços essenciais (alojamento web, email)</li>
              <li>Autoridades públicas, quando legalmente obrigados</li>
              <li>Parceiros de entrega, para cumprimento de encomendas</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">7. Conservação dos Dados</h2>
            <p className="text-wood-700 leading-relaxed">
              Conservamos os seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades para 
              as quais foram recolhidos, ou conforme exigido por lei. Dados de clientes são mantidos durante a 
              relação comercial e até 10 anos após a última transação para fins fiscais. Dados de contacto de 
              pedidos de orçamento não concretizados são eliminados após 2 anos.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">8. Os Seus Direitos</h2>
            <p className="text-wood-700 leading-relaxed mb-4">Ao abrigo do RGPD, tem os seguintes direitos:</p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li><strong>Acesso:</strong> solicitar informação sobre os dados que temos sobre si</li>
              <li><strong>Retificação:</strong> corrigir dados incorretos ou incompletos</li>
              <li><strong>Apagamento:</strong> solicitar a eliminação dos seus dados ("direito ao esquecimento")</li>
              <li><strong>Limitação:</strong> restringir o tratamento dos seus dados</li>
              <li><strong>Portabilidade:</strong> receber os seus dados num formato estruturado</li>
              <li><strong>Oposição:</strong> opor-se ao tratamento dos seus dados</li>
              <li><strong>Retirar consentimento:</strong> a qualquer momento, sem afetar a licitude do tratamento anterior</li>
            </ul>
            <p className="text-wood-700 leading-relaxed mt-4">
              Para exercer estes direitos, contacte-nos através de <a href="mailto:artsecrafts@outlook.pt" className="text-craft-accent hover:underline">artsecrafts@outlook.pt</a>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">9. Segurança dos Dados</h2>
            <p className="text-wood-700 leading-relaxed">
              Implementamos medidas técnicas e organizativas adequadas para proteger os seus dados pessoais 
              contra acesso não autorizado, perda, destruição ou alteração. O nosso website utiliza encriptação 
              SSL/TLS para proteger a transmissão de dados.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">10. Cookies</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              O nosso website pode utilizar cookies para melhorar a sua experiência de navegação. Utilizamos:
            </p>
            <ul className="list-disc list-inside text-wood-700 space-y-2 ml-4">
              <li><strong>Cookies essenciais:</strong> necessários para o funcionamento do website</li>
              <li><strong>Cookies analíticos:</strong> para compreender como os visitantes utilizam o website</li>
            </ul>
            <p className="text-wood-700 leading-relaxed mt-4">
              Pode gerir as suas preferências de cookies através das definições do seu navegador.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">11. Alterações a Esta Política</h2>
            <p className="text-wood-700 leading-relaxed">
              Reservamo-nos o direito de atualizar esta Política de Privacidade a qualquer momento. 
              Quaisquer alterações serão publicadas nesta página com a data de atualização revista. 
              Recomendamos que reveja periodicamente esta página.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">12. Reclamações</h2>
            <p className="text-wood-700 leading-relaxed">
              Se considerar que o tratamento dos seus dados viola a legislação de proteção de dados, 
              tem o direito de apresentar uma reclamação junto da Comissão Nacional de Proteção de Dados (CNPD): 
              <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className="text-craft-accent hover:underline ml-1">www.cnpd.pt</a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-craft-dark mb-4">13. Contacto</h2>
            <p className="text-wood-700 leading-relaxed mb-4">
              Para questões relacionadas com esta Política de Privacidade ou sobre o tratamento dos seus dados, contacte-nos:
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
            <a href="/termos" className="text-wood-400 hover:text-white transition-colors">Termos de Serviço</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
