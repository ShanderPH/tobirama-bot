'use client';

import { 
  Button, 
  Card, 
  CardBody, 
  CardHeader, 
  Divider,
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  CircularProgress
} from "@heroui/react";
import { 
  FaRocket, 
  FaGoogle, 
  FaTrello, 
  FaChartBar, 
  FaCog,
  FaShieldAlt,
  FaUsers,
  FaRobot,
  FaClipboardList,
  FaFileAlt,
  FaLifeRing
} from "react-icons/fa";
import { SiHubspot, SiJira, SiGooglesheets } from "react-icons/si";
import { useState, useEffect } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <CircularProgress 
          size="lg" 
          color="primary" 
          label="Carregando..." 
          classNames={{
            svg: "w-16 h-16",
            indicator: "stroke-primary"
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar 
        className="glass" 
        maxWidth="full" 
        position="sticky"
      >
        <NavbarBrand>
          <FaRobot className="text-primary text-2xl mr-2" />
          <p className="font-bold text-inherit text-lg">Tobirama Bot</p>
        </NavbarBrand>
        
        <NavbarContent className="hidden sm:flex gap-6" justify="center">
          <NavbarItem>
            <Link href="#features" className="text-foreground hover:text-primary">
              Funcionalidades
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link href="/installation" className="text-foreground hover:text-primary">
              Instalação
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link href="/docs" className="text-foreground hover:text-primary">
              Documentação
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link href="/contact" className="text-foreground hover:text-primary">
              Contato
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarContent justify="end">
          <NavbarItem>
            <Button 
              as={Link} 
              color="primary" 
              href="/installation" 
              variant="flat"
              startContent={<FaRocket />}
            >
              Começar Agora
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <FaRobot className="text-6xl text-primary mx-auto mb-6 animate-bounce" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-primary">Tobirama Bot</span>
              <br />
              <span className="text-gray-700">Automação Inteligente</span>
              <br />
              <span className="text-gray-600 text-2xl md:text-3xl">para Google Chat</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Potencialize sua produtividade com integrações avançadas ao Trello, HubSpot, 
              Jira, Google Sheets e geração automática de relatórios.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              as={Link}
              href="/installation"
              size="lg" 
              color="primary" 
              variant="solid"
              className="font-semibold px-8 py-3"
              startContent={<FaRocket />}
            >
              Instalar Agora
            </Button>
            <Button 
              as={Link}
              href="/docs"
              size="lg" 
              variant="bordered" 
              className="font-semibold px-8 py-3 border-primary text-primary hover:bg-primary hover:text-white"
              startContent={<FaFileAlt />}
            >
              Ver Documentação
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-2xl mx-auto opacity-60">
            <div className="flex flex-col items-center">
              <FaGoogle className="text-3xl mb-2 text-blue-500" />
              <span className="text-sm">Google Chat</span>
            </div>
            <div className="flex flex-col items-center">
              <FaTrello className="text-3xl mb-2 text-blue-600" />
              <span className="text-sm">Trello</span>
            </div>
            <div className="flex flex-col items-center">
              <SiHubspot className="text-3xl mb-2 text-orange-500" />
              <span className="text-sm">HubSpot</span>
            </div>
            <div className="flex flex-col items-center">
              <SiJira className="text-3xl mb-2 text-blue-700" />
              <span className="text-sm">Jira</span>
            </div>
            <div className="flex flex-col items-center col-span-2 md:col-span-1">
              <SiGooglesheets className="text-3xl mb-2 text-green-600" />
              <span className="text-sm">Google Sheets</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Funcionalidades Principais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubra como o Tobirama Bot pode revolucionar sua experiência no Google Chat
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <FaTrello className="text-blue-600 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">Integração Trello</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Crie cards, mova tarefas entre listas e receba notificações 
                  diretamente no Google Chat.
                </p>
              </CardBody>
            </Card>

            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <SiHubspot className="text-orange-500 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">CRM HubSpot</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Gerencie contatos, deals e tickets de suporte sem sair 
                  do seu ambiente de trabalho.
                </p>
              </CardBody>
            </Card>

            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <SiJira className="text-blue-700 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">Jira Service Desk</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Crie, atribua e acompanhe issues e tickets de forma 
                  integrada e eficiente.
                </p>
              </CardBody>
            </Card>

            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <SiGooglesheets className="text-green-600 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">Google Sheets</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Consulte e atualize planilhas, gere relatórios automáticos 
                  e mantenha dados sincronizados.
                </p>
              </CardBody>
            </Card>

            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <FaChartBar className="text-purple-600 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">Relatórios Automáticos</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Gere relatórios personalizados e dashboards em tempo real 
                  com insights valiosos.
                </p>
              </CardBody>
            </Card>

            <Card className="glass p-2 hover:scale-105 transition-transform">
              <CardHeader className="pb-2">
                <FaCog className="text-gray-600 text-3xl mb-2" />
                <h3 className="text-xl font-semibold">Automação Avançada</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600">
                  Configure workflows personalizados e automatize tarefas 
                  repetitivas com inteligência.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/5 to-blue-500/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary">
            Por que escolher o Tobirama Bot?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Seguro e Confiável</h3>
              <p className="text-gray-600">
                Proteção enterprise com autenticação Google OAuth 2.0 e criptografia de ponta.
              </p>
            </div>
            
            <div className="text-center">
              <FaUsers className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Colaborativo</h3>
              <p className="text-gray-600">
                Trabalhe em equipe com notificações inteligentes e workflows compartilhados.
              </p>
            </div>
            
            <div className="text-center">
              <FaRocket className="text-4xl text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Alta Performance</h3>
              <p className="text-gray-600">
                Respostas em tempo real com arquitetura otimizada para grandes equipes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">
            Acesso Rápido
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card 
              as={Link} 
              href="/installation"
              className="glass cursor-pointer hover:scale-105 transition-transform"
              isPressable
              isHoverable
            >
              <CardBody className="text-center p-6">
                <FaRocket className="text-3xl text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Instalação</h3>
                <p className="text-sm text-gray-600">Guia completo de instalação</p>
              </CardBody>
            </Card>
            
            <Card 
              as={Link} 
              href="/docs"
              className="glass cursor-pointer hover:scale-105 transition-transform"
              isPressable
              isHoverable
            >
              <CardBody className="text-center p-6">
                <FaClipboardList className="text-3xl text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Comandos</h3>
                <p className="text-sm text-gray-600">Lista de comandos disponíveis</p>
              </CardBody>
            </Card>
            
            <Card 
              as={Link} 
              href="/docs"
              className="glass cursor-pointer hover:scale-105 transition-transform"
              isPressable
              isHoverable
            >
              <CardBody className="text-center p-6">
                <FaFileAlt className="text-3xl text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Documentação</h3>
                <p className="text-sm text-gray-600">Manual completo do usuário</p>
              </CardBody>
            </Card>
            
            <Card 
              as={Link} 
              href="/contact"
              className="glass cursor-pointer hover:scale-105 transition-transform"
              isPressable
              isHoverable
            >
              <CardBody className="text-center p-6">
                <FaLifeRing className="text-3xl text-orange-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Suporte</h3>
                <p className="text-sm text-gray-600">Central de ajuda e FAQ</p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/10 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <FaRobot className="text-primary text-2xl mr-2" />
              <span className="font-bold text-lg">Tobirama Bot</span>
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <Link href="/privacy" className="hover:text-primary">Política de Privacidade</Link>
              <Link href="/terms" className="hover:text-primary">Termos de Serviço</Link>
              <Link href="/contact" className="hover:text-primary">Contato</Link>
            </div>
          </div>
          
          <Divider className="my-6" />
          
          <div className="text-center text-sm text-gray-500">
            <p>© 2024 Tobirama Bot. Todos os direitos reservados.</p>
            <p className="mt-1">Desenvolvido com ❤️ para otimizar sua produtividade no Google Chat</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
