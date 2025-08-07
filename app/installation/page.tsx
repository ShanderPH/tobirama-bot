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
  Code
} from "@heroui/react";
import { 
  FaRobot,
  FaCheck,
  FaExclamationTriangle,
  FaHome,
  FaArrowLeft,
  FaExternalLinkAlt,
  FaUser,
  FaShieldAlt
} from "react-icons/fa";
import { useState } from "react";

export default function Installation() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNumber) 
        ? prev.filter(n => n !== stepNumber)
        : [...prev, stepNumber]
    );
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

      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="mb-8">
          <Link href="/" className="text-primary flex items-center gap-2 mb-4 hover:underline">
            <FaArrowLeft /> Voltar ao Início
          </Link>
          <h1 className="text-4xl font-bold text-primary mb-4">Guia de Instalação</h1>
          <p className="text-lg text-gray-600">
            Siga este guia passo a passo para instalar o Tobirama Bot no seu Google Workspace.
          </p>
        </div>

        {/* Prerequisites */}
        <Card className="glass mb-8">
          <CardHeader>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <FaExclamationTriangle className="text-yellow-500" />
              Pré-requisitos
            </h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaCheck className="text-green-500 flex-shrink-0" />
                <span>Conta Google Workspace (Business, Enterprise ou Education)</span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheck className="text-green-500 flex-shrink-0" />
                <span>Permissões de administrador no Google Workspace</span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheck className="text-green-500 flex-shrink-0" />
                <span>Google Chat ativado para sua organização</span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheck className="text-green-500 flex-shrink-0" />
                <span>Acesso ao Google Cloud Console</span>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Installation Steps */}
        <div className="space-y-6">
          {/* Step 1 */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between w-full">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    completedSteps.includes(1) ? 'bg-green-500' : 'bg-primary'
                  }`}>
                    {completedSteps.includes(1) ? <FaCheck /> : '1'}
                  </div>
                  Acessar o Google Workspace Marketplace
                </h3>
                <Button
                  size="sm"
                  color={completedSteps.includes(1) ? "success" : "primary"}
                  variant="flat"
                  onPress={() => toggleStep(1)}
                >
                  {completedSteps.includes(1) ? "Concluído" : "Marcar como concluído"}
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Acesse o Google Workspace Marketplace para encontrar e instalar o Tobirama Bot.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold">Passos:</p>
                  <ol className="list-decimal list-inside space-y-1 pl-4">
                    <li>Acesse <Link href="https://workspace.google.com/marketplace" className="text-primary" isExternal>workspace.google.com/marketplace <FaExternalLinkAlt className="inline text-xs" /></Link></li>
                    <li>Faça login com sua conta de administrador</li>
                    <li>Pesquise por "Tobirama Bot" na barra de busca</li>
                    <li>Clique no aplicativo nos resultados</li>
                  </ol>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Step 2 */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between w-full">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    completedSteps.includes(2) ? 'bg-green-500' : 'bg-primary'
                  }`}>
                    {completedSteps.includes(2) ? <FaCheck /> : '2'}
                  </div>
                  Revisar Permissões e Instalar
                </h3>
                <Button
                  size="sm"
                  color={completedSteps.includes(2) ? "success" : "primary"}
                  variant="flat"
                  onPress={() => toggleStep(2)}
                >
                  {completedSteps.includes(2) ? "Concluído" : "Marcar como concluído"}
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Revise cuidadosamente as permissões solicitadas pelo aplicativo antes de instalar.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <div className="flex items-center">
                    <FaShieldAlt className="text-yellow-400 mr-2" />
                    <p className="text-sm text-yellow-800">
                      <strong>Permissões necessárias:</strong> Google Chat, Google Sheets, Drive (para relatórios)
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Passos:</p>
                  <ol className="list-decimal list-inside space-y-1 pl-4">
                    <li>Clique em "Instalar" na página do Tobirama Bot</li>
                    <li>Revise as permissões solicitadas</li>
                    <li>Clique em "Continuar" para autorizar</li>
                    <li>Aguarde a confirmação da instalação</li>
                  </ol>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Step 3 */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between w-full">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    completedSteps.includes(3) ? 'bg-green-500' : 'bg-primary'
                  }`}>
                    {completedSteps.includes(3) ? <FaCheck /> : '3'}
                  </div>
                  Configurar Integrações
                </h3>
                <Button
                  size="sm"
                  color={completedSteps.includes(3) ? "success" : "primary"}
                  variant="flat"
                  onPress={() => toggleStep(3)}
                >
                  {completedSteps.includes(3) ? "Concluído" : "Marcar como concluído"}
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Configure as integrações com as ferramentas que sua equipe utiliza.
                </p>
                
                <Accordion variant="splitted">
                  <AccordionItem key="trello" title="Configurar Trello" startContent={<div className="w-4 h-4 bg-blue-600 rounded"></div>}>
                    <div className="space-y-2">
                      <p>1. Acesse suas configurações do Trello</p>
                      <p>2. Gere uma chave de API em <Code>https://trello.com/power-ups/admin</Code></p>
                      <p>3. No Google Chat, digite: <Code>/tobirama config trello [sua-chave-api]</Code></p>
                      <p>4. Autorize a conexão quando solicitado</p>
                    </div>
                  </AccordionItem>
                  
                  <AccordionItem key="hubspot" title="Configurar HubSpot" startContent={<div className="w-4 h-4 bg-orange-500 rounded"></div>}>
                    <div className="space-y-2">
                      <p>1. Acesse o HubSpot App Marketplace</p>
                      <p>2. Procure e instale a integração "Tobirama Bot"</p>
                      <p>3. No Google Chat, digite: <Code>/tobirama config hubspot</Code></p>
                      <p>4. Siga as instruções de autenticação OAuth</p>
                    </div>
                  </AccordionItem>
                  
                  <AccordionItem key="jira" title="Configurar Jira" startContent={<div className="w-4 h-4 bg-blue-700 rounded"></div>}>
                    <div className="space-y-2">
                      <p>1. No Jira, vá para Administração → Sistema → API Tokens</p>
                      <p>2. Crie um novo token de API</p>
                      <p>3. No Google Chat, digite: <Code>/tobirama config jira [url-instance] [email] [token]</Code></p>
                      <p>4. Teste a conexão com <Code>/tobirama test jira</Code></p>
                    </div>
                  </AccordionItem>
                </Accordion>
              </div>
            </CardBody>
          </Card>

          {/* Step 4 */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between w-full">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    completedSteps.includes(4) ? 'bg-green-500' : 'bg-primary'
                  }`}>
                    {completedSteps.includes(4) ? <FaCheck /> : '4'}
                  </div>
                  Testar a Instalação
                </h3>
                <Button
                  size="sm"
                  color={completedSteps.includes(4) ? "success" : "primary"}
                  variant="flat"
                  onPress={() => toggleStep(4)}
                >
                  {completedSteps.includes(4) ? "Concluído" : "Marcar como concluído"}
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Verifique se o bot está funcionando corretamente no seu Google Chat.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold">Comandos de teste:</p>
                  <div className="bg-gray-100 p-4 rounded space-y-1">
                    <Code className="block">/tobirama help</Code>
                    <Code className="block">/tobirama status</Code>
                    <Code className="block">/tobirama version</Code>
                  </div>
                </div>
                <div className="bg-green-50 border-l-4 border-green-400 p-4">
                  <p className="text-sm text-green-800">
                    Se você receber respostas para estes comandos, o bot está funcionando corretamente!
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Success Section */}
        {completedSteps.length === 4 && (
          <Card className="glass bg-green-50 border-green-200 mt-8">
            <CardBody className="text-center">
              <FaCheck className="text-6xl text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-800 mb-2">
                Parabéns! Instalação Concluída
              </h3>
              <p className="text-green-700 mb-4">
                O Tobirama Bot está pronto para usar. Comece explorando os comandos disponíveis.
              </p>
              <div className="flex gap-4 justify-center">
                <Button as={Link} href="/docs" color="success" startContent={<FaUser />}>
                  Ver Documentação
                </Button>
                <Button as={Link} href="/" variant="bordered" startContent={<FaHome />}>
                  Voltar ao Início
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Support Section */}
        <Card className="glass mt-8">
          <CardHeader>
            <h3 className="text-xl font-bold">Precisa de Ajuda?</h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-600 mb-4">
              Se você encontrou problemas durante a instalação, consulte nossa documentação ou entre em contato.
            </p>
            <div className="flex gap-4">
              <Button as={Link} href="/docs" variant="bordered">
                Documentação Completa
              </Button>
              <Button as={Link} href="/contact" color="primary" variant="flat">
                Falar com Suporte
              </Button>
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
          </div>
        </div>
      </footer>
    </div>
  );
}