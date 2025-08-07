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
  Input,
  Textarea,
  Select,
  SelectItem,
  Chip
} from "@heroui/react";
import { 
  FaRobot,
  FaHome,
  FaArrowLeft,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaLifeRing,
  FaBug,
  FaLightbulb,
  FaComment,
  FaGlobe,
  FaShieldAlt
} from "react-icons/fa";
import { useState } from "react";

type ContactType = "support" | "bug" | "feature" | "general";

interface FormData {
  name: string;
  email: string;
  company?: string;
  type: ContactType;
  subject: string;
  message: string;
  priority: "low" | "medium" | "high";
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    type: "general",
    subject: "",
    message: "",
    priority: "medium"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const contactTypes = [
    { key: "support", label: "Suporte Técnico", icon: <FaLifeRing className="text-blue-600" />, desc: "Precisa de ajuda com instalação ou configuração" },
    { key: "bug", label: "Reportar Bug", icon: <FaBug className="text-red-600" />, desc: "Encontrou um problema ou erro no bot" },
    { key: "feature", label: "Sugestão", icon: <FaLightbulb className="text-yellow-600" />, desc: "Tem uma ideia para melhorar o bot" },
    { key: "general", label: "Geral", icon: <FaComment className="text-gray-600" />, desc: "Dúvidas gerais ou feedback" }
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Assunto é obrigatório";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Mensagem é obrigatória";
    } else if (formData.message.length < 20) {
      newErrors.message = "Mensagem deve ter pelo menos 20 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would send the data to your backend
      console.log('Form data:', formData);
      
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        type: "general",
        subject: "",
        message: "",
        priority: "medium"
      });
      
    } catch (_error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const getTypeIcon = (type: ContactType) => {
    return contactTypes.find(t => t.key === type)?.icon || <FaComment />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'primary';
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
          <h1 className="text-4xl font-bold text-primary mb-4">Entre em Contato</h1>
          <p className="text-lg text-gray-600">
            Estamos aqui para ajudar! Entre em contato conosco para suporte, sugestões ou dúvidas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <h3 className="text-xl font-bold">Informações de Contato</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-primary text-lg" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-sm text-gray-600">support@tobiramabot.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <FaClock className="text-primary text-lg" />
                    <div>
                      <p className="font-medium">Horário de Atendimento</p>
                      <p className="text-sm text-gray-600">Seg-Sex: 9h-18h (BRT)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaGlobe className="text-primary text-lg" />
                    <div>
                      <p className="font-medium">Idiomas</p>
                      <p className="text-sm text-gray-600">Português, English</p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="glass">
              <CardHeader>
                <h3 className="text-xl font-bold">Status do Serviço</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>API Principal</span>
                    <Chip color="success" variant="flat" size="sm">
                      Operacional
                    </Chip>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Integrações</span>
                    <Chip color="success" variant="flat" size="sm">
                      Operacional
                    </Chip>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Relatórios</span>
                    <Chip color="warning" variant="flat" size="sm">
                      Degradado
                    </Chip>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Suporte</span>
                    <Chip color="success" variant="flat" size="sm">
                      Disponível
                    </Chip>
                  </div>
                </div>
                <Divider className="my-4" />
                <p className="text-sm text-gray-600">
                  Última atualização: há 2 minutos
                </p>
              </CardBody>
            </Card>

            <Card className="glass bg-blue-50 border-blue-200">
              <CardHeader>
                <h3 className="text-lg font-bold text-blue-800 flex items-center gap-2">
                  <FaShieldAlt />
                  Política de Privacidade
                </h3>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-blue-700 mb-3">
                  Seus dados são protegidos e utilizados apenas para fornecer suporte técnico.
                </p>
                <Button 
                  as={Link} 
                  href="/privacy" 
                  size="sm" 
                  variant="bordered" 
                  className="border-blue-400 text-blue-700"
                >
                  Ler Política Completa
                </Button>
              </CardBody>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <h3 className="text-xl font-bold">Envie uma Mensagem</h3>
              </CardHeader>
              <CardBody>
                {submitStatus === 'success' && (
                  <Card className="bg-green-50 border-green-200 mb-6">
                    <CardBody>
                      <div className="flex items-center gap-2 text-green-800">
                        <FaCheckCircle />
                        <span className="font-medium">Mensagem enviada com sucesso!</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Responderemos em até 24 horas úteis.
                      </p>
                    </CardBody>
                  </Card>
                )}

                {submitStatus === 'error' && (
                  <Card className="bg-red-50 border-red-200 mb-6">
                    <CardBody>
                      <div className="flex items-center gap-2 text-red-800">
                        <FaExclamationTriangle />
                        <span className="font-medium">Erro ao enviar mensagem</span>
                      </div>
                      <p className="text-sm text-red-700 mt-1">
                        Tente novamente ou entre em contato por email.
                      </p>
                    </CardBody>
                  </Card>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Nome Completo"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onValueChange={(value) => handleInputChange('name', value)}
                      isInvalid={!!errors.name}
                      errorMessage={errors.name}
                      isRequired
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onValueChange={(value) => handleInputChange('email', value)}
                      isInvalid={!!errors.email}
                      errorMessage={errors.email}
                      isRequired
                    />
                  </div>

                  <Input
                    label="Empresa (Opcional)"
                    placeholder="Nome da sua empresa"
                    value={formData.company}
                    onValueChange={(value) => handleInputChange('company', value)}
                  />

                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Tipo de Contato
                    </label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {contactTypes.map((type) => (
                        <Card
                          key={type.key}
                          isPressable
                          isHoverable
                          className={`cursor-pointer border-2 transition-all ${
                            formData.type === type.key 
                              ? 'border-primary bg-primary/5' 
                              : 'border-gray-200 hover:border-primary/50'
                          }`}
                          onPress={() => handleInputChange('type', type.key)}
                        >
                          <CardBody className="p-3">
                            <div className="flex items-center gap-3">
                              {type.icon}
                              <div>
                                <p className="font-medium">{type.label}</p>
                                <p className="text-xs text-gray-600">{type.desc}</p>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <Input
                        label="Assunto"
                        placeholder="Resumo do seu contato"
                        value={formData.subject}
                        onValueChange={(value) => handleInputChange('subject', value)}
                        isInvalid={!!errors.subject}
                        errorMessage={errors.subject}
                        isRequired
                      />
                    </div>
                    <Select
                      label="Prioridade"
                      selectedKeys={[formData.priority]}
                      onSelectionChange={(keys) => {
                        const priority = Array.from(keys)[0] as string;
                        handleInputChange('priority', priority);
                      }}
                    >
                      <SelectItem key="low">Baixa</SelectItem>
                      <SelectItem key="medium">Média</SelectItem>
                      <SelectItem key="high">Alta</SelectItem>
                    </Select>
                  </div>

                  <Textarea
                    label="Mensagem"
                    placeholder="Descreva detalhadamente sua dúvida, problema ou sugestão..."
                    value={formData.message}
                    onValueChange={(value) => handleInputChange('message', value)}
                    isInvalid={!!errors.message}
                    errorMessage={errors.message}
                    minRows={5}
                    maxRows={10}
                    isRequired
                  />

                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {getTypeIcon(formData.type)}
                      <span>{contactTypes.find(t => t.key === formData.type)?.label}</span>
                      <Chip 
                        size="sm" 
                        color={getPriorityColor(formData.priority)} 
                        variant="flat"
                      >
                        {formData.priority === 'low' ? 'Baixa' : 
                         formData.priority === 'medium' ? 'Média' : 'Alta'} Prioridade
                      </Chip>
                    </div>

                    <Button
                      type="submit"
                      color="primary"
                      size="lg"
                      isLoading={isSubmitting}
                      startContent={!isSubmitting && <FaEnvelope />}
                      className="px-8"
                    >
                      {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                    </Button>
                  </div>
                </form>
              </CardBody>
            </Card>

            {/* Quick Help */}
            <Card className="glass mt-6">
              <CardHeader>
                <h3 className="text-lg font-bold">Precisa de Ajuda Rápida?</h3>
              </CardHeader>
              <CardBody>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button
                    as={Link}
                    href="/docs"
                    variant="bordered"
                    startContent={<FaLifeRing />}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <p className="font-medium">Central de Ajuda</p>
                      <p className="text-xs text-gray-600">FAQ e documentação</p>
                    </div>
                  </Button>

                  <Button
                    as={Link}
                    href="/installation"
                    variant="bordered"
                    startContent={<FaRobot />}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <p className="font-medium">Guia de Instalação</p>
                      <p className="text-xs text-gray-600">Passo a passo completo</p>
                    </div>
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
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
            <Link href="/docs" className="hover:text-primary">Documentação</Link>
            <Link href="/installation" className="hover:text-primary">Instalação</Link>
            <Link href="/privacy" className="hover:text-primary">Privacidade</Link>
            <Link href="/terms" className="hover:text-primary">Termos</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}