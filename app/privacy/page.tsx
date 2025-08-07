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
  NavbarItem
} from "@heroui/react";
import { 
  FaRobot,
  FaHome,
  FaArrowLeft,
  FaShieldAlt,
  FaDatabase,
  FaCookie,
  FaUserSecret,
  FaGavel,
  FaEnvelope,
  FaCalendarAlt,
  FaGlobe,
  FaLock,
  FaEye,
  FaTrash,
  FaEdit
} from "react-icons/fa";

export default function Privacy() {
  const lastUpdated = "7 de Janeiro de 2025";

  const sections = [
    {
      id: "coleta",
      title: "1. Informações que Coletamos",
      icon: <FaDatabase className="text-blue-600" />,
      content: [
        {
          subtitle: "Informações fornecidas diretamente por você:",
          items: [
            "Nome e endereço de email (quando você configura o bot)",
            "Informações da sua conta do Google Workspace",
            "Configurações e preferências do bot",
            "Mensagens e comandos enviados ao bot",
            "Dados de feedback e suporte técnico"
          ]
        },
        {
          subtitle: "Informações coletadas automaticamente:",
          items: [
            "Logs de uso e interações com o bot",
            "Endereço IP e informações do dispositivo",
            "Dados de performance e diagnóstico",
            "Metadados de mensagens (horário, origem)",
            "Estatísticas de utilização das funcionalidades"
          ]
        },
        {
          subtitle: "Informações de integrações:",
          items: [
            "Dados do Trello (boards, cards, listas acessíveis)",
            "Informações do HubSpot CRM (conforme permissões)",
            "Dados do Jira (issues, projetos autorizados)",
            "Conteúdo do Google Sheets (apenas planilhas compartilhadas)",
            "Tokens de autenticação (armazenados criptografados)"
          ]
        }
      ]
    },
    {
      id: "uso",
      title: "2. Como Usamos suas Informações",
      icon: <FaUserSecret className="text-green-600" />,
      content: [
        {
          subtitle: "Finalidades principais:",
          items: [
            "Fornecer e operar os serviços do Tobirama Bot",
            "Processar comandos e executar integrações solicitadas",
            "Gerar relatórios e dashboards personalizados",
            "Manter e melhorar a funcionalidade do bot",
            "Fornecer suporte técnico e responder dúvidas"
          ]
        },
        {
          subtitle: "Finalidades secundárias:",
          items: [
            "Analisar padrões de uso para melhorias",
            "Detectar e prevenir atividades fraudulentas",
            "Enviar notificações importantes sobre o serviço",
            "Cumprir obrigações legais e regulamentares",
            "Desenvolver novas funcionalidades baseadas no feedback"
          ]
        }
      ]
    },
    {
      id: "compartilhamento",
      title: "3. Compartilhamento de Informações",
      icon: <FaGlobe className="text-orange-600" />,
      content: [
        {
          subtitle: "NÃO compartilhamos seus dados com terceiros, exceto:",
          items: [
            "Com seu consentimento explícito",
            "Para cumprir obrigações legais",
            "Para proteger nossos direitos e propriedade",
            "Em caso de fusão ou aquisição (com notificação prévia)",
            "Com provedores de serviço essenciais (sob acordos rígidos)"
          ]
        },
        {
          subtitle: "Provedores de serviço autorizados:",
          items: [
            "Google Cloud Platform (hospedagem e infraestrutura)",
            "Serviços de monitoramento e análise",
            "Provedores de suporte técnico",
            "Serviços de backup e recuperação",
            "Todos sob acordos de confidencialidade"
          ]
        }
      ]
    },
    {
      id: "seguranca",
      title: "4. Segurança dos Dados",
      icon: <FaLock className="text-purple-600" />,
      content: [
        {
          subtitle: "Medidas de proteção implementadas:",
          items: [
            "Criptografia de dados em trânsito e em repouso",
            "Autenticação OAuth 2.0 com Google",
            "Acesso restrito por princípio do menor privilégio",
            "Monitoramento contínuo de segurança",
            "Auditorias regulares de segurança",
            "Backup seguro e recuperação de desastres"
          ]
        },
        {
          subtitle: "Controles de acesso:",
          items: [
            "Tokens de API com escopo limitado",
            "Sessões com expiração automática",
            "Logs de auditoria para todas as ações",
            "Isolamento de dados por organização",
            "Validação rigorosa de entrada de dados"
          ]
        }
      ]
    },
    {
      id: "direitos",
      title: "5. Seus Direitos (LGPD)",
      icon: <FaGavel className="text-red-600" />,
      content: [
        {
          subtitle: "Você tem o direito de:",
          items: [
            "Acessar seus dados pessoais que processamos",
            "Corrigir dados incompletos ou incorretos",
            "Solicitar a exclusão de seus dados",
            "Revogar consentimento a qualquer momento",
            "Portabilidade de dados em formato estruturado",
            "Ser informado sobre compartilhamento de dados"
          ]
        },
        {
          subtitle: "Como exercer seus direitos:",
          items: [
            "Entre em contato através do email: privacy@tobiramabot.com",
            "Use o comando '/tobirama privacy request' no bot",
            "Acesse o painel de configurações do usuário",
            "Responderemos em até 15 dias úteis",
            "Alguns direitos podem ter limitações legais"
          ]
        }
      ]
    },
    {
      id: "retencao",
      title: "6. Retenção de Dados",
      icon: <FaCalendarAlt className="text-teal-600" />,
      content: [
        {
          subtitle: "Períodos de retenção:",
          items: [
            "Dados da conta: enquanto o bot estiver ativo",
            "Logs de interação: 12 meses",
            "Dados de suporte: 24 meses após resolução",
            "Dados de backup: 90 dias",
            "Dados analíticos: 36 meses (anonimizados)"
          ]
        },
        {
          subtitle: "Exclusão automática:",
          items: [
            "Contas inativas por mais de 2 anos",
            "Logs antigos conforme política de retenção",
            "Dados temporários de cache (7 dias)",
            "Sessões expiradas (24 horas)",
            "Você pode solicitar exclusão antecipada"
          ]
        }
      ]
    },
    {
      id: "cookies",
      title: "7. Cookies e Tecnologias Similares",
      icon: <FaCookie className="text-yellow-600" />,
      content: [
        {
          subtitle: "Tipos de cookies utilizados:",
          items: [
            "Cookies essenciais: necessários para funcionamento",
            "Cookies de preferência: lembram suas configurações",
            "Cookies analíticos: melhoram nosso serviço",
            "Não utilizamos cookies de marketing/publicidade"
          ]
        },
        {
          subtitle: "Controle de cookies:",
          items: [
            "Você pode desabilitar cookies no navegador",
            "Cookies essenciais não podem ser desabilitados",
            "Desabilitar cookies pode afetar funcionalidades",
            "Use as configurações de privacidade do navegador"
          ]
        }
      ]
    },
    {
      id: "internacional",
      title: "8. Transferências Internacionais",
      icon: <FaGlobe className="text-indigo-600" />,
      content: [
        {
          subtitle: "Localização dos dados:",
          items: [
            "Dados principais processados no Brasil",
            "Backup em servidores da Google (EUA)",
            "Transferências protegidas por cláusulas contratuais",
            "Compliance com Marco Civil da Internet",
            "Adequação às leis locais de proteção de dados"
          ]
        }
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
            <FaShieldAlt className="text-6xl text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-primary mb-4">Política de Privacidade</h1>
            <p className="text-lg text-gray-600 mb-2">
              Sua privacidade é fundamental para nós. Esta política explica como coletamos,
              usamos e protegemos suas informações.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <FaCalendarAlt />
              <span>Última atualização: {lastUpdated}</span>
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
                O <strong>Tobirama Bot</strong> ("nós", "nosso" ou "bot") está comprometido em proteger e 
                respeitar sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, 
                compartilhamos e protegemos informações sobre você quando você usa nosso chatbot para Google Chat.
              </p>
              <p>
                Esta política está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018), 
                o Marco Civil da Internet (Lei 12.965/2014) e outras regulamentações aplicáveis de proteção de dados.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <p className="text-blue-800">
                  <strong>Importante:</strong> Ao usar o Tobirama Bot, você concorda com as práticas descritas 
                  nesta Política de Privacidade. Se você não concordar com algum aspecto desta política, 
                  não use nosso serviço.
                </p>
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
                <div className="space-y-4">
                  {section.content.map((subsection, subIndex) => (
                    <div key={subIndex}>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        {subsection.subtitle}
                      </h4>
                      <ul className="space-y-1 ml-4">
                        {subsection.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2 text-gray-600">
                            <span className="text-primary mt-1.5 text-xs">●</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Contact and Updates */}
        <div className="mt-12 space-y-6">
          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaEnvelope className="text-primary" />
                9. Contato e Dúvidas
              </h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-700">
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados pessoais, 
                  entre em contato conosco:
                </p>
                <div className="bg-gray-50 p-4 rounded space-y-2">
                  <p><strong>Email:</strong> privacy@tobiramabot.com</p>
                  <p><strong>Data Protection Officer:</strong> dpo@tobiramabot.com</p>
                  <p><strong>Formulário de Contato:</strong> <Link href="/contact" className="text-primary">tobiramabot.com/contact</Link></p>
                  <p><strong>Comando do Bot:</strong> <code>/tobirama privacy help</code></p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="glass">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaEdit className="text-primary" />
                10. Alterações nesta Política
              </h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-700">
                  Podemos atualizar esta Política de Privacidade periodicamente. Quando o fizermos:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Atualizaremos a data "Última atualização" no topo da página</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Notificaremos sobre mudanças significativas via Google Chat</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Enviaremos email para administradores das organizações</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span>Manteremos versões anteriores da política disponíveis</span>
                  </li>
                </ul>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <p className="text-yellow-800">
                    <strong>Recomendação:</strong> Revise esta política periodicamente para se manter 
                    informado sobre como protegemos suas informações.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card className="glass bg-primary/5 border-primary/20">
            <CardHeader>
              <h3 className="text-xl font-bold text-primary">Ações Rápidas</h3>
            </CardHeader>
            <CardBody>
              <div className="grid md:grid-cols-3 gap-4">
                <Button
                  as={Link}
                  href="/contact"
                  color="primary"
                  startContent={<FaEnvelope />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Contatar DPO</p>
                    <p className="text-xs opacity-80">Dúvidas sobre privacidade</p>
                  </div>
                </Button>

                <Button
                  color="primary"
                  variant="bordered"
                  startContent={<FaEye />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Ver Meus Dados</p>
                    <p className="text-xs opacity-80">Acessar dados pessoais</p>
                  </div>
                </Button>

                <Button
                  color="danger"
                  variant="bordered"
                  startContent={<FaTrash />}
                  className="justify-start h-auto p-4"
                >
                  <div className="text-left">
                    <p className="font-medium">Excluir Conta</p>
                    <p className="text-xs opacity-80">Remover todos os dados</p>
                  </div>
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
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
            <Link href="/terms" className="hover:text-primary">Termos de Serviço</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}