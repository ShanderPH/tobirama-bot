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
  Accordion,
  AccordionItem,
  Code,
  Tabs,
  Tab,
  Input,
  Spacer
} from "@heroui/react";
import { 
  FaRobot,
  FaHome,
  FaArrowLeft,
  FaSearch,
  FaTerminal,
  FaTrello,
  FaChartBar,
  FaCog,
  FaQuestionCircle,
  FaExclamationTriangle,
  FaLightbulb,
  FaBook,
  FaKeyboard
} from "react-icons/fa";
import { SiHubspot, SiJira, SiGooglesheets } from "react-icons/si";
import { useState } from "react";

export default function Documentation() {
  const [searchTerm, setSearchTerm] = useState("");

  const commands = [
    {
      category: "Geral",
      icon: <FaRobot className="text-primary" />,
      commands: [
        { cmd: "/tobirama help", desc: "Exibe a lista completa de comandos disponíveis" },
        { cmd: "/tobirama status", desc: "Verifica o status atual do bot e suas integrações" },
        { cmd: "/tobirama version", desc: "Mostra a versão atual do bot e informações do sistema" },
        { cmd: "/tobirama ping", desc: "Testa a conectividade básica do bot" }
      ]
    },
    {
      category: "Trello",
      icon: <FaTrello className="text-blue-600" />,
      commands: [
        { cmd: "/tobirama trello boards", desc: "Lista todos os boards disponíveis" },
        { cmd: "/tobirama trello create card \"título\" \"descrição\"", desc: "Cria um novo card no Trello" },
        { cmd: "/tobirama trello move card [ID] [lista]", desc: "Move um card para outra lista" },
        { cmd: "/tobirama trello search \"termo\"", desc: "Busca cards por título ou descrição" },
        { cmd: "/tobirama trello assign [card-ID] @usuário", desc: "Atribui um card a um membro" }
      ]
    },
    {
      category: "HubSpot CRM",
      icon: <SiHubspot className="text-orange-500" />,
      commands: [
        { cmd: "/tobirama hubspot contacts search \"nome\"", desc: "Busca contatos no CRM" },
        { cmd: "/tobirama hubspot deals list", desc: "Lista deals em andamento" },
        { cmd: "/tobirama hubspot create contact", desc: "Inicia wizard para criar novo contato" },
        { cmd: "/tobirama hubspot tickets mine", desc: "Exibe seus tickets abertos" },
        { cmd: "/tobirama hubspot report sales", desc: "Gera relatório de vendas do mês" }
      ]
    },
    {
      category: "Jira",
      icon: <SiJira className="text-blue-700" />,
      commands: [
        { cmd: "/tobirama jira create issue", desc: "Cria uma nova issue no Jira" },
        { cmd: "/tobirama jira assign [issue-key] @usuário", desc: "Atribui uma issue a alguém" },
        { cmd: "/tobirama jira search \"JQL query\"", desc: "Busca issues usando JQL" },
        { cmd: "/tobirama jira sprint current", desc: "Mostra o status do sprint atual" },
        { cmd: "/tobirama jira burndown", desc: "Gera gráfico burndown do sprint" }
      ]
    },
    {
      category: "Google Sheets",
      icon: <SiGooglesheets className="text-green-600" />,
      commands: [
        { cmd: "/tobirama sheets list", desc: "Lista planilhas compartilhadas do workspace" },
        { cmd: "/tobirama sheets read [planilha-ID] A1:C10", desc: "Lê dados de uma planilha" },
        { cmd: "/tobirama sheets update [planilha-ID] A1 \"valor\"", desc: "Atualiza uma célula específica" },
        { cmd: "/tobirama sheets create report", desc: "Cria relatório automático" },
        { cmd: "/tobirama sheets backup [planilha-ID]", desc: "Cria backup da planilha" }
      ]
    },
    {
      category: "Relatórios",
      icon: <FaChartBar className="text-purple-600" />,
      commands: [
        { cmd: "/tobirama report daily", desc: "Gera relatório diário de atividades" },
        { cmd: "/tobirama report weekly team", desc: "Relatório semanal da equipe" },
        { cmd: "/tobirama report custom", desc: "Inicia wizard para relatório personalizado" },
        { cmd: "/tobirama report schedule daily 09:00", desc: "Agenda relatório automático" },
        { cmd: "/tobirama report export pdf", desc: "Exporta último relatório em PDF" }
      ]
    },
    {
      category: "Configurações",
      icon: <FaCog className="text-gray-600" />,
      commands: [
        { cmd: "/tobirama config show", desc: "Mostra configurações atuais" },
        { cmd: "/tobirama config notifications on/off", desc: "Liga/desliga notificações" },
        { cmd: "/tobirama config timezone America/Sao_Paulo", desc: "Define fuso horário" },
        { cmd: "/tobirama config language pt-BR", desc: "Altera idioma do bot" },
        { cmd: "/tobirama config reset", desc: "Restaura configurações padrão" }
      ]
    }
  ];

  const faqs = [
    {
      question: "Como faço para conectar o bot ao Trello pela primeira vez?",
      answer: "Primeiro, certifique-se de ter uma conta Trello ativa. Use o comando '/tobirama config trello' e siga as instruções de autenticação. Você precisará autorizar o bot a acessar seus boards do Trello."
    },
    {
      question: "Posso usar o bot em chats privados ou apenas em grupos?",
      answer: "O Tobirama Bot funciona tanto em conversas privadas quanto em espaços/grupos do Google Chat. Em grupos, use @ para mencionar o bot antes dos comandos."
    },
    {
      question: "Como agendar relatórios automáticos?",
      answer: "Use o comando '/tobirama report schedule [frequência] [horário]'. Por exemplo: '/tobirama report schedule daily 09:00' para receber relatórios diários às 9h."
    },
    {
      question: "O bot armazena minhas informações?",
      answer: "O bot não armazena dados pessoais permanentemente. Ele mantém apenas configurações básicas e logs temporários para funcionar corretamente, seguindo as políticas de privacidade do Google."
    },
    {
      question: "Como criar workflows personalizados?",
      answer: "Use o comando '/tobirama workflow create' para iniciar o assistente de criação. Você pode definir gatilhos, condições e ações para automatizar tarefas repetitivas."
    },
    {
      question: "Posso integrar outras ferramentas além das mencionadas?",
      answer: "Atualmente suportamos Trello, HubSpot, Jira e Google Sheets. Estamos trabalhando para adicionar mais integrações. Entre em contato para sugerir novas ferramentas."
    }
  ];

  const troubleshooting = [
    {
      issue: "Bot não responde aos comandos",
      solution: "Verifique se o bot está ativo com '/tobirama ping'. Se não responder, contate o administrador para verificar se a instalação está correta.",
      severity: "high"
    },
    {
      issue: "Erro de autenticação no Trello/HubSpot",
      solution: "Revogue as permissões antigas nas configurações da ferramenta e refaça a autenticação usando '/tobirama config [ferramenta]'.",
      severity: "medium"
    },
    {
      issue: "Relatórios não são gerados",
      solution: "Verifique se você tem permissão para acessar os dados necessários. Use '/tobirama report test' para diagnosticar problemas.",
      severity: "medium"
    },
    {
      issue: "Comandos em português não funcionam",
      solution: "Configure o idioma com '/tobirama config language pt-BR'. O bot pode precisar de alguns minutos para aplicar a mudança.",
      severity: "low"
    }
  ];

  const filteredCommands = commands.map(category => ({
    ...category,
    commands: category.commands.filter(cmd => 
      cmd.cmd.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cmd.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.commands.length > 0);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'medium':
        return <FaExclamationTriangle className="text-yellow-500" />;
      default:
        return <FaLightbulb className="text-blue-500" />;
    }
  };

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

      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="mb-8">
          <Link href="/" className="text-primary flex items-center gap-2 mb-4 hover:underline">
            <FaArrowLeft /> Voltar ao Início
          </Link>
          <h1 className="text-4xl font-bold text-primary mb-4">Documentação</h1>
          <p className="text-lg text-gray-600">
            Manual completo do usuário com comandos, FAQ e soluções de problemas.
          </p>
        </div>

        <Tabs aria-label="Documentação" color="primary" variant="bordered" classNames={{
          tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider",
          cursor: "w-full bg-primary",
          tab: "max-w-fit px-0 h-12",
          tabContent: "group-data-[selected=true]:text-primary"
        }}>
          <Tab key="commands" title={
            <div className="flex items-center space-x-2">
              <FaTerminal />
              <span>Comandos</span>
            </div>
          }>
            <div className="py-6">
              <div className="mb-6">
                <Input
                  placeholder="Buscar comandos..."
                  startContent={<FaSearch />}
                  value={searchTerm}
                  onValueChange={setSearchTerm}
                  className="max-w-md"
                />
              </div>

              <div className="space-y-6">
                {filteredCommands.map((category, index) => (
                  <Card key={index} className="glass">
                    <CardHeader>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        {category.icon}
                        {category.category}
                      </h3>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-3">
                        {category.commands.map((command, cmdIndex) => (
                          <div key={cmdIndex} className="border-l-2 border-primary/20 pl-4">
                            <Code className="text-sm font-mono bg-gray-100 text-primary">
                              {command.cmd}
                            </Code>
                            <p className="text-gray-600 mt-1">{command.desc}</p>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>

              {filteredCommands.length === 0 && searchTerm && (
                <div className="text-center py-8">
                  <FaSearch className="text-4xl text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum comando encontrado para "{searchTerm}"</p>
                </div>
              )}
            </div>
          </Tab>

          <Tab key="faq" title={
            <div className="flex items-center space-x-2">
              <FaQuestionCircle />
              <span>FAQ</span>
            </div>
          }>
            <div className="py-6">
              <h2 className="text-2xl font-bold mb-6">Perguntas Frequentes</h2>
              <Accordion variant="splitted">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    aria-label={faq.question}
                    title={faq.question}
                    startContent={<FaQuestionCircle className="text-primary" />}
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Tab>

          <Tab key="troubleshooting" title={
            <div className="flex items-center space-x-2">
              <FaExclamationTriangle />
              <span>Soluções</span>
            </div>
          }>
            <div className="py-6">
              <h2 className="text-2xl font-bold mb-6">Solução de Problemas</h2>
              <div className="space-y-4">
                {troubleshooting.map((item, index) => (
                  <Card key={index} className="glass">
                    <CardHeader>
                      <h3 className="font-bold flex items-center gap-2">
                        {getSeverityIcon(item.severity)}
                        {item.issue}
                      </h3>
                    </CardHeader>
                    <CardBody>
                      <p className="text-gray-600">{item.solution}</p>
                    </CardBody>
                  </Card>
                ))}
              </div>

              <Card className="glass mt-8 bg-blue-50 border-blue-200">
                <CardHeader>
                  <h3 className="font-bold text-blue-800 flex items-center gap-2">
                    <FaLightbulb className="text-blue-600" />
                    Dicas Importantes
                  </h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Use '/tobirama help' sempre que tiver dúvidas sobre comandos</li>
                    <li>• Em grupos, sempre mencione @Tobirama Bot antes do comando</li>
                    <li>• Comandos são case-sensitive, use exatamente como documentado</li>
                    <li>• Para comandos longos, use aspas para parâmetros com espaços</li>
                    <li>• Verifique suas permissões se comandos não funcionarem</li>
                  </ul>
                </CardBody>
              </Card>
            </div>
          </Tab>

          <Tab key="shortcuts" title={
            <div className="flex items-center space-x-2">
              <FaKeyboard />
              <span>Atalhos</span>
            </div>
          }>
            <div className="py-6">
              <h2 className="text-2xl font-bold mb-6">Atalhos e Comandos Rápidos</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="glass">
                  <CardHeader>
                    <h3 className="font-bold">Comandos Essenciais</h3>
                  </CardHeader>
                  <CardBody>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <Code>/tb help</Code>
                        <span className="text-sm text-gray-600">Ajuda rápida</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb s</Code>
                        <span className="text-sm text-gray-600">Status</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb ping</Code>
                        <span className="text-sm text-gray-600">Teste conectividade</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb cfg</Code>
                        <span className="text-sm text-gray-600">Configurações</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                <Card className="glass">
                  <CardHeader>
                    <h3 className="font-bold">Atalhos de Relatórios</h3>
                  </CardHeader>
                  <CardBody>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <Code>/tb rd</Code>
                        <span className="text-sm text-gray-600">Relatório diário</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb rw</Code>
                        <span className="text-sm text-gray-600">Relatório semanal</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb rc</Code>
                        <span className="text-sm text-gray-600">Relatório customizado</span>
                      </div>
                      <div className="flex justify-between">
                        <Code>/tb re pdf</Code>
                        <span className="text-sm text-gray-600">Exportar PDF</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>

              <Card className="glass mt-6">
                <CardHeader>
                  <h3 className="font-bold">Combinações Úteis</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Workflow de Início do Dia:</h4>
                      <div className="bg-gray-100 p-3 rounded space-y-1">
                        <Code className="block">/tb s</Code>
                        <Code className="block">/tb trello boards</Code>
                        <Code className="block">/tb jira sprint current</Code>
                        <Code className="block">/tb rd</Code>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Setup de Projeto:</h4>
                      <div className="bg-gray-100 p-3 rounded space-y-1">
                        <Code className="block">/tb trello create card "Nome do Projeto" "Descrição"</Code>
                        <Code className="block">/tb jira create issue</Code>
                        <Code className="block">/tb sheets create report</Code>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Tab>
        </Tabs>

        <Spacer y={8} />

        {/* Quick Help Section */}
        <Card className="glass bg-primary/5 border-primary/20">
          <CardHeader>
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <FaBook />
              Precisa de Mais Ajuda?
            </h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-600 mb-4">
              Se você não encontrou o que procurava, entre em contato conosco ou visite nossa base de conhecimento completa.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button as={Link} href="/contact" color="primary" startContent={<FaQuestionCircle />}>
                Falar com Suporte
              </Button>
              <Button as={Link} href="/installation" variant="bordered" startContent={<FaCog />}>
                Guia de Instalação
              </Button>
              <Button as={Link} href="/" variant="light" startContent={<FaHome />}>
                Voltar ao Início
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-primary/10 py-8 px-4 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <FaRobot className="text-primary text-2xl mr-2" />
            <span className="font-bold text-lg">Tobirama Bot</span>
          </div>
          <div className="flex flex-wrap gap-6 justify-center text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <Link href="/installation" className="hover:text-primary">Instalação</Link>
            <Link href="/contact" className="hover:text-primary">Contato</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}