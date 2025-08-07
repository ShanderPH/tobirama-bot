'use client';

import { 
  Button, 
  Card, 
  CardBody, 
  CardHeader, 
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/react";
import { 
  FaRobot,
  FaHome,
  FaArrowLeft,
  FaGavel,
  FaHandshake,
  FaExclamationTriangle,
  FaUserCheck,
  FaCreditCard,
  FaShieldAlt,
  FaBan,
  FaEnvelope,
  FaCalendarAlt,
  FaBalanceScale,
  FaGlobe,
  FaEdit,
  FaFileContract
} from "react-icons/fa";

export default function Terms() {
  const lastUpdated = "7 de Janeiro de 2025";
  const effectiveDate = "7 de Janeiro de 2025";

  const sections = [
    {
      id: "aceitacao",
      title: "1. Aceitação dos Termos",
      icon: <FaHandshake className="text-blue-600" />,
      content: [
        "Ao acessar, instalar ou usar o Tobirama Bot, você concorda em ficar vinculado a estes Termos de Serviço ('Termos').",
        "Se você não concordar com qualquer parte destes termos, não poderá usar o serviço.",
        "Estes termos constituem um acordo legal entre você ('Usuário') e o Tobirama Bot ('nós', 'nosso' ou 'Serviço').",
        "O uso do bot por menores de 18 anos deve ser supervisionado por um responsável legal.",
        "Organizações são responsáveis pelo uso do bot por seus membros e funcionários."
      ]
    },
    {
      id: "elegibilidade",
      title: "2. Elegibilidade e Conta",
      icon: <FaUserCheck className="text-green-600" />,
      content: [
        "Você deve ter pelo menos 18 anos ou ter permissão de um responsável legal para usar o serviço.",
        "É necessária uma conta válida do Google Workspace para usar o Tobirama Bot.",
        "Você é responsável por manter a confidencialidade de suas credenciais de acesso.",
        "Deve notificar-nos imediatamente sobre qualquer uso não autorizado de sua conta.",
        "Uma pessoa ou entidade pode manter apenas uma conta ativa.",
        "Contas empresariais devem ser criadas por administradores autorizados."
      ]
    },
    {
      id: "servicos",
      title: "3. Descrição dos Serviços",
      icon: <FaRobot className="text-purple-600" />,
      content: [
        "O Tobirama Bot é um chatbot para Google Chat que oferece integrações com ferramentas de produtividade.",
        "O serviço inclui integrações com Trello, HubSpot, Jira, Google Sheets e geração de relatórios.",
        "Fornecemos comandos automatizados, notificações e workflows personalizáveis.",
        "O serviço pode incluir recursos beta ou experimentais marcados claramente como tal.",
        "Nos reservamos o direito de modificar, suspender ou descontinuar qualquer aspecto do serviço com aviso prévio.",
        "Alguns recursos podem estar disponíveis apenas para determinados tipos de conta."
      ]
    },
    {
      id: "uso-aceitavel",
      title: "4. Uso Aceitável",
      icon: <FaShieldAlt className="text-teal-600" />,
      content: [
        "Você concorda em usar o bot apenas para finalidades legais e autorizadas.",
        "É proibido usar o serviço para atividades fraudulentas, abusivas ou prejudiciais.",
        "Não tente contornar limitações técnicas ou de segurança do sistema.",
        "É proibido fazer engenharia reversa, descompilar ou modificar o bot.",
        "Não use o serviço para enviar spam, malware ou conteúdo malicioso.",
        "Respeite os direitos de propriedade intelectual de terceiros.",
        "Não compartilhe credenciais de acesso ou permita uso não autorizado."
      ]
    },
    {
      id: "proibicoes",
      title: "5. Atividades Proibidas",
      icon: <FaBan className="text-red-600" />,
      content: [
        "Usar o bot para atividades ilegais ou que violem regulamentações aplicáveis.",
        "Interferir no funcionamento normal do serviço ou tentar causar sobrecarga nos sistemas.",
        "Coletar informações de outros usuários sem autorização expressa.",
        "Personificar outras pessoas ou organizações.",
        "Transmitir vírus, worms, cavalos de troia ou outros códigos maliciosos.",
        "Violar direitos de privacidade ou propriedade intelectual de terceiros.",
        "Usar o serviço para assédio, bullying ou comportamento discriminatório.",
        "Tentar obter acesso não autorizado a sistemas ou dados."
      ]
    },
    {
      id: "disponibilidade",
      title: "6. Disponibilidade do Serviço",
      icon: <FaGlobe className="text-indigo-600" />,
      content: [
        "Nos esforçamos para manter o serviço disponível 24/7, mas não garantimos uptime de 100%.",
        "Manutenções programadas serão comunicadas com antecedência quando possível.",
        "Não somos responsáveis por interrupções causadas por terceiros ou força maior.",
        "O serviço pode ter limitações de taxa de uso para manter a performance.",
        "Alguns recursos podem estar temporariamente indisponíveis durante atualizações.",
        "Fornecemos status do serviço em tempo real através de nossa página de status."
      ]
    },
    {
      id: "propriedade",
      title: "7. Propriedade Intelectual",
      icon: <FaFileContract className="text-orange-600" />,
      content: [
        "O Tobirama Bot e todo seu conteúdo são propriedade nossa ou de nossos licenciadores.",
        "Você recebe uma licença limitada, não exclusiva e revogável para usar o serviço.",
        "Esta licença não inclui direitos para revender, distribuir ou criar trabalhos derivados.",
        "Marcas registradas, logotipos e nomes comerciais são propriedade de seus respectivos donos.",
        "Você mantém propriedade sobre os dados que você fornece ao serviço.",
        "Concedemos licença para usar seus dados apenas conforme necessário para fornecer o serviço."
      ]
    },
    {
      id: "responsabilidade",
      title: "8. Limitação de Responsabilidade",
      icon: <FaBalanceScale className="text-gray-600" />,
      content: [
        "O serviço é fornecido 'como está' sem garantias expressas ou implícitas.",
        "Não garantimos que o serviço será ininterrupto, seguro ou livre de erros.",
        "Nossa responsabilidade total não excederá o valor pago pelo serviço nos últimos 12 meses.",
        "Não somos responsáveis por danos indiretos, incidentais, especiais ou consequenciais.",
        "Você assume total responsabilidade pelo uso do serviço e por suas consequências.",
        "Algumas jurisdições não permitem limitações de garantia, então algumas limitações podem não se aplicar."
      ]
    },
    {
      id: "dados",
      title: "9. Proteção de Dados",
      icon: <FaShieldAlt className="text-green-600" />,
      content: [
        "O tratamento de dados pessoais é regido por nossa Política de Privacidade.",
        "Você é responsável por garantir que tem autorização para compartilhar dados conosco.",
        "Implementamos medidas técnicas e organizacionais adequadas para proteger dados.",
        "Notificaremos sobre incidentes de segurança conforme exigido por lei.",
        "Você pode solicitar acesso, correção ou exclusão de seus dados pessoais.",
        "Cumprimos com LGPD, Marco Civil da Internet e outras leis aplicáveis de proteção de dados."
      ]
    },
    {
      id: "pagamento",
      title: "10. Pagamentos e Cobrança",
      icon: <FaCreditCard className="text-yellow-600" />,
      content: [
        "Alguns recursos podem estar disponíveis apenas em planos pagos.",
        "Preços estão sujeitos a alterações com aviso prévio de 30 dias.",
        "Pagamentos são processados através de provedores terceirizados seguros.",
        "Reembolsos são fornecidos conforme nossa política de reembolso publicada.",
        "Taxas não pagas podem resultar em suspensão ou cancelamento do serviço.",
        "Você é responsável por todos os impostos aplicáveis."
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar className="glass" maxWidth="full" position="sticky">
        <NavbarBrand>
          <FaRobot className="text-primary text-2xl mr-2" />
          <p className="font-bold text-inherit text-lg">Tobirama Bot</p>
        </NavbarBrand>
        
        <NavbarContent justify="end">
          <NavbarItem>
            <Button 
              as={Link} 
              href="/" 
              variant="light"
              startContent={<FaHome />}
            >
              Início
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="mb-8">
          <Link href="/" className="text-primary flex items-center gap-2 mb-4 hover:underline">
            <FaArrowLeft /> Voltar ao Início
          </Link>
          <div className="text-center mb-8">
            <FaGavel className="text-6xl text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-primary mb-4">Termos de Serviço</h1>
            <p className="text-lg text-gray-600 mb-4">
              Estes termos regem o uso do Tobirama Bot. Leia atentamente antes de usar nosso serviço.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <FaCalendarAlt />
                <span>Última atualização: {lastUpdated}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaFileContract />
                <span>Vigência: {effectiveDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <Card className="glass mb-8">
          <CardHeader>
            <h2 className="text-2xl font-bold text-primary">Introdução</h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-4 text-gray-700">
              <p>
                Bem-vindo ao <strong>Tobirama Bot</strong>! Estes Termos de Serviço ("Termos") estabelecem 
                as regras e diretrizes para o uso de nosso chatbot para Google Chat e serviços relacionados.
              </p>
              <p>
                Este documento é um contrato legal entre você (o "Usuário") e o Tobirama Bot (o "Serviço"), 
                e rege todos os aspectos do seu uso de nossa plataforma.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <div className="flex items-start gap-2">
                  <FaExclamationTriangle className="text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-yellow-800 font-medium">Importante:</p>
                    <p className="text-yellow-800 text-sm">
                      Ao usar o Tobirama Bot, você confirma que leu, entendeu e concorda com estes Termos. 
                      Se você não concordar, deve cessar imediatamente o uso do serviço.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Main Sections */}
        <div className="space-y-6">
          {sections.map((section, _index) => (
            <Card key={section.id} className="glass">
              <CardHeader>
                <h3 className="text-xl font-bold flex items-center gap-3">
                  {section.icon}
                  {section.title}
                </h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3">
                      <span className="text-primary mt-2 text-xs flex-shrink-0">●</span>
                      <p className="text-gray-600">{item}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Additional Terms */}
        <div className="mt-12 space-y-6">
          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaEdit className="text-primary" />
                11. Modificações dos Termos
              </h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-700">
                  Reservamo-nos o direito de modificar estes Termos a qualquer momento. Quando o fizermos:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Publicaremos os novos termos nesta página</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Atualizaremos a data "Última atualização"</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Notificaremos sobre mudanças significativas via email ou Google Chat</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>O uso continuado constitui aceitação dos novos termos</span>
                  </li>
                </ul>
              </div>
            </CardBody>
          </Card>

          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaBan className="text-red-600" />
                12. Rescisão
              </h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Por sua parte:</h4>
                  <ul className="space-y-1 ml-4">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Você pode encerrar sua conta a qualquer momento</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Use o comando '/tobirama account delete' ou entre em contato</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Dados serão excluídos conforme nossa Política de Privacidade</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Por nossa parte:</h4>
                  <ul className="space-y-1 ml-4">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Podemos suspender contas que violem estes Termos</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Forneceremos aviso prévio sempre que possível</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary mt-1.5 text-xs">●</span>
                      <span>Contas inativas podem ser encerradas após 2 anos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaBalanceScale className="text-purple-600" />
                13. Lei Aplicável e Jurisdição
              </h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <p className="text-gray-700">
                  Estes Termos são regidos pelas leis da República Federativa do Brasil.
                </p>
                <p className="text-gray-700">
                  Qualquer disputa será submetida à jurisdição exclusiva dos tribunais brasileiros, 
                  especificamente o foro da cidade de São Paulo/SP.
                </p>
                <p className="text-gray-700">
                  Aplicam-se o Código de Defesa do Consumidor, Marco Civil da Internet, LGPD e 
                  demais legislações pertinentes.
                </p>
              </div>
            </CardBody>
          </Card>

          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaEnvelope className="text-primary" />
                14. Contato
              </h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-700 mb-4">
                Para dúvidas sobre estes Termos de Serviço, entre em contato:
              </p>
              <div className="bg-gray-50 p-4 rounded space-y-2">
                <p><strong>Email Legal:</strong> legal@tobiramabot.com</p>
                <p><strong>Suporte Geral:</strong> support@tobiramabot.com</p>
                <p><strong>Formulário de Contato:</strong> <Link href="/contact" className="text-primary">tobiramabot.com/contact</Link></p>
                <p><strong>Endereço:</strong> Disponível mediante solicitação</p>
              </div>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card className="glass bg-primary/5 border-primary/20">
            <CardHeader>
              <h3 className="text-xl font-bold text-primary">Próximos Passos</h3>
            </CardHeader>
            <CardBody>
              <div className="grid md:grid-cols-3 gap-4">
                <Button
                  as={Link}
                  href="/privacy"
                  color="primary"
                  variant="bordered"
                  startContent={<FaShieldAlt />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Política de Privacidade</p>
                    <p className="text-xs opacity-80">Como protegemos seus dados</p>
                  </div>
                </Button>

                <Button
                  as={Link}
                  href="/installation"
                  color="primary"
                  startContent={<FaRobot />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Instalar o Bot</p>
                    <p className="text-xs opacity-80">Comece a usar agora</p>
                  </div>
                </Button>

                <Button
                  as={Link}
                  href="/contact"
                  color="primary"
                  variant="bordered"
                  startContent={<FaEnvelope />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Dúvidas Legais</p>
                    <p className="text-xs opacity-80">Entre em contato</p>
                  </div>
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Acknowledgment */}
        <Card className="glass bg-green-50 border-green-200 mt-8">
          <CardBody>
            <div className="text-center">
              <FaHandshake className="text-4xl text-green-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-green-800 mb-2">
                Obrigado por usar o Tobirama Bot!
              </h3>
              <p className="text-green-700">
                Ao continuar usando nosso serviço, você confirma que leu e aceita estes Termos de Serviço 
                e nossa Política de Privacidade.
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-primary/10 py-8 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <FaRobot className="text-primary text-2xl mr-2" />
            <span className="font-bold text-lg">Tobirama Bot</span>
          </div>
          <div className="flex flex-wrap gap-6 justify-center text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <Link href="/docs" className="hover:text-primary">Documentação</Link>
            <Link href="/contact" className="hover:text-primary">Contato</Link>
            <Link href="/privacy" className="hover:text-primary">Política de Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}