/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';

// --- CONFIGURAÇÃO DO RASTREAMENTO (VALORES PADRÃO) ---
const DEFAULT_TRACKING = {
  template: "Olá, vim da origem: {origem}. Cliquei em: {botao}. Campanha: {utm_campaign}.",
  enableExternal: false,
  endpoint: "https://seu-webhook.com/endpoint",
};

// Componente auxiliar para ícones
const Icon = ({ name, className, size = 20 }: { name: string; className?: string; size?: number }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) return <LucideIcons.Link className={className} size={size} />;
  return <LucideIcon className={className} size={size} />;
};

// Helper para garantir que URLs externas tenham protocolo
const formatUrl = (url: string) => {
  if (!url || url === '#' || url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:')) {
    return url;
  }
  return `https://${url}`;
};

export default function App() {
  // --- SISTEMA DE RASTREAMENTO ---
  const [visitorData, setVisitorData] = useState<any>(null);

  useEffect(() => {
    // 1. Captura de parâmetros UTM e Referrer
    const params = new URLSearchParams(window.location.search);
    const utms = {
      source: params.get('utm_source'),
      medium: params.get('utm_medium'),
      campaign: params.get('utm_campaign'),
      content: params.get('utm_content'),
      term: params.get('utm_term'),
    };

    const referrer = document.referrer;
    
    // 2. Classificação Automática de Origem
    let origemResumida = "Direto";
    if (utms.source) {
      origemResumida = utms.source;
    } else if (referrer.includes('instagram.com')) {
      origemResumida = "Instagram";
    } else if (referrer.includes('facebook.com')) {
      origemResumida = "Facebook";
    } else if (referrer.includes('google.com')) {
      origemResumida = "Google";
    } else if (referrer.includes('linkedin.com')) {
      origemResumida = "LinkedIn";
    } else if (referrer.includes('whatsapp.com')) {
      origemResumida = "WhatsApp";
    } else if (referrer) {
      origemResumida = "Outro Website";
    }

    const data = {
      ...utms,
      referrer,
      origem: origemResumida,
      timestamp_acesso: new Date().toISOString()
    };

    // 3. Armazenamento Temporário (SessionStorage)
    const stored = sessionStorage.getItem('tracking_data');
    if (!stored) {
      sessionStorage.setItem('tracking_data', JSON.stringify(data));
      setVisitorData(data);
    } else {
      setVisitorData(JSON.parse(stored));
    }
  }, []);

  // Função para registrar cliques e enviar para endpoint (opcional)
  const trackClick = async (buttonName: string, destination: string) => {
    const clickInfo = {
      botao: buttonName,
      destino: destination,
      data_hora: new Date().toLocaleString(),
      origem: visitorData?.origem || "Desconhecida",
      utm_campaign: visitorData?.campaign || "Nenhuma",
      full_tracking: visitorData
    };

    console.log("Track Click:", clickInfo);

    // Envio Opcional para Webhook / Google Sheets
    if (dados.tracking_enable_external === "true") {
      try {
        /* 
        await fetch(dados.tracking_endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(clickInfo)
        });
        */
      } catch (e) {
        console.error("Erro ao enviar log externo:", e);
      }
    }
  };

  // Helper para gerar link de WhatsApp com rastreamento
  const getTrackedWhatsAppUrl = (buttonName: string) => {
    const baseNum = dados.whatsapp_link.match(/\d+/)?.[0] || "5511999999999";
    const msg = dados.tracking_template
      .replace('{origem}', visitorData?.origem || "Direto")
      .replace('{botao}', buttonName)
      .replace('{utm_campaign}', visitorData?.campaign || "Nenhuma");
    
    return `https://wa.me/${baseNum}?text=${encodeURIComponent(msg)}`;
  };

  // --- ESTADO INICIAL DOS DADOS ---
  const [dados, setDados] = useState({
    // Perfil
    foto_perfil: "https://picsum.photos/seed/natsousa/200/200",
    nome: "Nat Sousa",
    subtitulo: "Fundadora | Eniesse Hub de E-commerce",
    descricao: "Conectando marcas veganas, naturais e artesanais ao mercado digital.",
    
    // Botões Hero
    texto_botao_principal: "Fale comigo no WhatsApp",
    link_botao_principal: "https://wa.me/5511999999999",
    texto_botao_venda: "Quero vender na Eniesse",
    link_botao_venda: "#",

    // Links Principais
    link_1_titulo: "🛍 Loja Eniesse",
    link_1_url: "#",
    link_1_icone: "ShoppingBag",
    link_1_cor: "#065f46",

    link_2_titulo: "📦 Seja fornecedor da Eniesse",
    link_2_url: "#",
    link_2_icone: "Package",
    link_2_cor: "#3b82f6",

    link_3_titulo: "📲 Instagram",
    link_3_url: "#",
    link_3_icone: "Instagram",
    link_3_cor: "#e1306c",

    link_4_titulo: "💼 LinkedIn",
    link_4_url: "#",
    link_4_icone: "Linkedin",
    link_4_cor: "#0077b5",

    link_5_titulo: "📅 Agendar conversa",
    link_5_url: "#",
    link_5_icone: "Calendar",
    link_5_cor: "#f59e0b",

    // Serviços
    servico_1_titulo: "Hub de E-commerce",
    servico_1_descricao: "Conectamos marcas naturais ao mercado digital.",
    servico_1_link: "#",
    servico_1_icone: "Globe",
    
    servico_2_titulo: "Consultoria para marcas artesanais",
    servico_2_descricao: "Estruturação para vender online.",
    servico_2_link: "#",
    servico_2_icone: "Users",
    
    servico_3_titulo: "Marketplace vegano e natural",
    servico_3_descricao: "Venda seus produtos dentro da Eniesse.",
    servico_3_link: "#",
    servico_3_icone: "ShoppingBag",

    // Contatos
    whatsapp_link: "https://wa.me/5511999999999",
    email: "mailto:contato@eniesse.com.br",
    instagram_link: "https://instagram.com/eniesse",
    linkedin_link: "https://linkedin.com/in/natsousa",

    // Tema
    cor_primaria: "#065f46",
    cor_fundo: "#fafafa",
    cor_texto: "#022c22",

    // Rastreamento
    tracking_template: DEFAULT_TRACKING.template,
    tracking_enable_external: "false",
    tracking_endpoint: DEFAULT_TRACKING.endpoint,
  });

  const [showEditor, setShowEditor] = useState(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDados(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      
      {/* --- PAINEL DE EDIÇÃO (ESQUERDA) --- */}
      {showEditor && (
        <aside className="w-full lg:w-96 bg-white border-r border-neutral-200 h-screen overflow-y-auto p-6 space-y-8 sticky top-0 z-50 shadow-xl lg:shadow-none">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <LucideIcons.Settings size={20} className="text-emerald-600" />
              Painel de Edição
            </h2>
            <button onClick={() => setShowEditor(false)} className="p-2 hover:bg-neutral-100 rounded-full">
              <LucideIcons.X size={20} />
            </button>
          </div>

          <div className="space-y-6 pb-10">
            {/* Seção: Perfil */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Perfil</h3>
              
              <div className="space-y-2">
                <label className="text-xs font-medium">Foto de Perfil</label>
                
                {/* Upload de Arquivo */}
                <div className="flex items-center gap-3 p-3 border-2 border-dashed border-neutral-200 rounded-xl hover:border-emerald-500 transition-colors cursor-pointer relative group">
                  <LucideIcons.Upload size={20} className="text-neutral-400 group-hover:text-emerald-500" />
                  <div className="flex-grow">
                    <p className="text-xs font-bold">Subir foto do computador</p>
                    <p className="text-[10px] text-neutral-400">PNG, JPG ou GIF</p>
                  </div>
                  <input 
                    type="file" 
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setDados(prev => ({ ...prev, foto_perfil: reader.result as string }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-neutral-100"></div>
                  <span className="flex-shrink mx-4 text-[10px] text-neutral-300 uppercase font-bold tracking-widest">ou use uma URL</span>
                  <div className="flex-grow border-t border-neutral-100"></div>
                </div>

                <input 
                  name="foto_perfil" 
                  placeholder="https://exemplo.com/foto.jpg"
                  value={dados.foto_perfil.startsWith('data:') ? '' : dados.foto_perfil} 
                  onChange={handleChange} 
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" 
                />
                
                <div className="flex gap-2 mt-2">
                  {[
                    "https://picsum.photos/seed/natsousa/200/200",
                    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                    "https://api.dicebear.com/7.x/avataaars/svg?seed=Anya",
                    "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka"
                  ].map((url, i) => (
                    <button 
                      key={i}
                      onClick={() => setDados(prev => ({ ...prev, foto_perfil: url }))}
                      className="w-10 h-10 rounded-full border-2 border-transparent hover:border-emerald-500 overflow-hidden transition-all"
                    >
                      <img src={url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                  <button 
                    onClick={() => setDados(prev => ({ ...prev, foto_perfil: "" }))}
                    className="w-10 h-10 rounded-full border-2 border-dashed border-neutral-300 flex items-center justify-center text-neutral-400 hover:border-emerald-500"
                  >
                    <LucideIcons.User size={16} />
                  </button>
                </div>
                <p className="text-[10px] text-neutral-400 italic">Clique nos círculos acima para trocar o avatar rapidamente.</p>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Nome</label>
                <input name="nome" value={dados.nome} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Subtítulo</label>
                <input name="subtitulo" value={dados.subtitulo} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Descrição</label>
                <textarea name="descricao" value={dados.descricao} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-20" />
              </div>
            </div>

            {/* Seção: Cores */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Cores</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium">Primária</label>
                  <input type="color" name="cor_primaria" value={dados.cor_primaria} onChange={handleChange} className="w-full h-10 p-1 border rounded-lg cursor-pointer" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Fundo</label>
                  <input type="color" name="cor_fundo" value={dados.cor_fundo} onChange={handleChange} className="w-full h-10 p-1 border rounded-lg cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Seção: Botões Hero */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Botões Hero</h3>
              <div className="p-3 bg-neutral-50 rounded-xl space-y-3">
                <p className="text-xs font-bold text-neutral-400">Botão 1 (Principal)</p>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Texto</label>
                  <input name="texto_botao_principal" value={dados.texto_botao_principal} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Link</label>
                  <input name="link_botao_principal" value={dados.link_botao_principal} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
                </div>
              </div>

              <div className="p-3 bg-neutral-50 rounded-xl space-y-3">
                <p className="text-xs font-bold text-neutral-400">Botão 2 (Secundário)</p>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Texto</label>
                  <input name="texto_botao_venda" value={dados.texto_botao_venda} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Link</label>
                  <input name="link_botao_venda" value={dados.link_botao_venda} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
                </div>
              </div>
            </div>

            {/* Seção: Links Principais */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Links Principais</h3>
              <p className="text-[10px] text-neutral-400 italic">Dica: Use nomes como Instagram, Linkedin, ShoppingBag, Store, Mail.</p>
              {[1, 2, 3, 4, 5].map(num => (
                <div key={num} className="p-3 bg-neutral-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-bold text-neutral-400">Link {num}</p>
                    <div className="w-6 h-6 flex items-center justify-center bg-white border rounded shadow-sm">
                      <Icon name={(dados as any)[`link_${num}_icone`]} size={14} />
                    </div>
                  </div>
                  <input name={`link_${num}_titulo`} value={(dados as any)[`link_${num}_titulo`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="Título" />
                  <input name={`link_${num}_url`} value={(dados as any)[`link_${num}_url`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="URL" />
                  <div className="flex gap-2">
                    <input name={`link_${num}_icone`} value={(dados as any)[`link_${num}_icone`]} onChange={handleChange} className="w-1/2 p-2 text-sm border rounded-lg" placeholder="Nome do Ícone" />
                    <input type="color" name={`link_${num}_cor`} value={(dados as any)[`link_${num}_cor`]} onChange={handleChange} className="w-1/2 h-9 p-1 border rounded-lg" />
                  </div>
                </div>
              ))}
            </div>

            {/* Seção: Serviços */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Serviços</h3>
              {[1, 2, 3].map(num => (
                <div key={num} className="p-3 bg-neutral-50 rounded-xl space-y-3">
                  <p className="text-xs font-bold text-neutral-400">Serviço {num}</p>
                  <input name={`servico_${num}_titulo`} value={(dados as any)[`servico_${num}_titulo`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="Título" />
                  <textarea name={`servico_${num}_descricao`} value={(dados as any)[`servico_${num}_descricao`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg h-16" placeholder="Descrição" />
                  <div className="grid grid-cols-2 gap-2">
                    <input name={`servico_${num}_icone`} value={(dados as any)[`servico_${num}_icone`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="Ícone (ex: Globe)" />
                    <input name={`servico_${num}_link`} value={(dados as any)[`servico_${num}_link`]} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="Link" />
                  </div>
                </div>
              ))}
            </div>

            {/* Seção: Contato */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Contato</h3>
              <div className="space-y-2">
                <label className="text-xs font-medium">WhatsApp (Número com DDD)</label>
                <input name="whatsapp_link" value={dados.whatsapp_link} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" placeholder="ex: 5511999999999" />
                <p className="text-[10px] text-neutral-400 italic">O sistema usará este número para gerar links rastreados.</p>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">E-mail</label>
                <input name="email" value={dados.email} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Instagram Link</label>
                <input name="instagram_link" value={dados.instagram_link} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">LinkedIn Link</label>
                <input name="linkedin_link" value={dados.linkedin_link} onChange={handleChange} className="w-full p-2 text-sm border rounded-lg" />
              </div>
            </div>

            {/* Seção: Rastreamento */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b pb-1">Inteligência de Rastreamento</h3>
              
              <div className="p-3 bg-emerald-50 rounded-xl space-y-3 border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-700">
                  <LucideIcons.Target size={16} />
                  <p className="text-xs font-bold">Mensagem do WhatsApp</p>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-emerald-600 uppercase">Template da Mensagem</label>
                  <textarea 
                    name="tracking_template" 
                    value={dados.tracking_template} 
                    onChange={handleChange} 
                    className="w-full p-2 text-sm border rounded-lg h-24 bg-white" 
                    placeholder="Use {origem}, {botao} e {utm_campaign}"
                  />
                  <p className="text-[10px] text-emerald-600/70 leading-tight">
                    Variáveis disponíveis:<br/>
                    <b>{"{origem}"}</b>: De onde veio (ex: Instagram)<br/>
                    <b>{"{botao}"}</b>: Qual botão clicou<br/>
                    <b>{"{utm_campaign}"}</b>: Nome da campanha UTM
                  </p>
                </div>
              </div>

              <div className="p-3 bg-neutral-50 rounded-xl space-y-3 border border-neutral-200">
                <div className="flex items-center gap-2 text-neutral-600">
                  <LucideIcons.Zap size={16} />
                  <p className="text-xs font-bold">Integrações Avançadas</p>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase">Log Externo (Webhook)</label>
                  <select 
                    name="tracking_enable_external" 
                    value={dados.tracking_enable_external} 
                    onChange={(e) => setDados(prev => ({ ...prev, tracking_enable_external: e.target.value }))}
                    className="w-full p-2 text-sm border rounded-lg bg-white"
                  >
                    <option value="false">Desativado</option>
                    <option value="true">Ativado (Webhook/Sheets)</option>
                  </select>
                </div>
                {dados.tracking_enable_external === "true" && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-neutral-500 uppercase">URL do Endpoint</label>
                    <input 
                      name="tracking_endpoint" 
                      value={dados.tracking_endpoint} 
                      onChange={handleChange} 
                      className="w-full p-2 text-sm border rounded-lg bg-white" 
                      placeholder="https://seu-webhook.com/..."
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Botão para reabrir o editor se fechado */}
      {!showEditor && (
        <button 
          onClick={() => setShowEditor(true)}
          className="fixed bottom-6 left-6 z-50 bg-teal-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
        >
          <LucideIcons.Settings size={24} />
        </button>
      )}

      {/* --- PREVIEW DA PÁGINA (DIREITA) --- */}
      <main className="flex-grow overflow-y-auto" style={{ backgroundColor: dados.cor_fundo, color: dados.cor_texto }}>
        <div className="max-w-2xl mx-auto px-4 pt-12 pb-20 space-y-12">
          
          {/* 1. Hero Section */}
          <section className="text-center space-y-6">
            <motion.div 
              key={dados.foto_perfil}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative inline-block"
            >
              <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-emerald-400 to-blue-500 shadow-xl mx-auto overflow-hidden flex items-center justify-center bg-white">
                {dados.foto_perfil ? (
                  <img 
                    src={dados.foto_perfil} 
                    alt={dados.nome}
                    className="w-full h-full object-cover rounded-full border-4 border-white"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = ""; // Trigger fallback
                    }}
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-4 border-white bg-neutral-100 flex items-center justify-center text-neutral-400">
                    <LucideIcons.User size={64} />
                  </div>
                )}
              </div>
            </motion.div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">{dados.nome}</h1>
              <p className="font-medium" style={{ color: dados.cor_primaria }}>{dados.subtitulo}</p>
              <p className="text-neutral-500 max-w-sm mx-auto text-sm leading-relaxed">{dados.descricao}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                id="hero-btn-principal"
                href={getTrackedWhatsAppUrl(dados.texto_botao_principal)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick(dados.texto_botao_principal, dados.link_botao_principal)}
                className="btn-primary w-full sm:w-auto text-white"
                style={{ backgroundColor: dados.cor_primaria }}
              >
                <LucideIcons.MessageCircle className="mr-2" size={20} />
                {dados.texto_botao_principal}
              </a>
              <a 
                id="hero-btn-venda"
                href={formatUrl(dados.link_botao_venda)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick(dados.texto_botao_venda, dados.link_botao_venda)}
                className="btn-primary bg-white w-full sm:w-auto shadow-none border-2 hover:bg-neutral-50"
                style={{ color: dados.cor_primaria, borderColor: dados.cor_primaria }}
              >
                <LucideIcons.Store className="mr-2" size={20} />
                {dados.texto_botao_venda}
              </a>
            </div>
          </section>

          {/* 2. Links Principais */}
          <section className="grid gap-4">
            {[
              { id: 1, titulo: dados.link_1_titulo, url: dados.link_1_url, icone: dados.link_1_icone, cor: dados.link_1_cor },
              { id: 2, titulo: dados.link_2_titulo, url: dados.link_2_url, icone: dados.link_2_icone, cor: dados.link_2_cor },
              { id: 3, titulo: dados.link_3_titulo, url: dados.link_3_url, icone: dados.link_3_icone, cor: dados.link_3_cor },
              { id: 4, titulo: dados.link_4_titulo, url: dados.link_4_url, icone: dados.link_4_icone, cor: dados.link_4_cor },
              { id: 5, titulo: dados.link_5_titulo, url: dados.link_5_url, icone: dados.link_5_icone, cor: dados.link_5_cor },
            ].map((link, index) => (
              <motion.a
                key={link.id}
                id={`main-link-${link.id}`}
                href={formatUrl(link.url)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick(link.titulo, link.url)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center p-4 glass rounded-2xl group transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: link.cor }}
                >
                  <Icon name={link.icone} />
                </div>
                <span className="ml-4 font-semibold flex-grow" style={{ color: dados.cor_texto }}>{link.titulo}</span>
                <LucideIcons.ChevronRight className="text-neutral-300 group-hover:text-neutral-500 transition-colors" />
              </motion.a>
            ))}
          </section>

          {/* 3. Sessão Serviços */}
          <section className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-bold">O que eu faço</h2>
              <div className="h-1 flex-grow mx-4 bg-neutral-100 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: 1, titulo: dados.servico_1_titulo, desc: dados.servico_1_descricao, link: dados.servico_1_link, icone: dados.servico_1_icone },
                { id: 2, titulo: dados.servico_2_titulo, desc: dados.servico_2_descricao, link: dados.servico_2_link, icone: dados.servico_2_icone },
                { id: 3, titulo: dados.servico_3_titulo, desc: dados.servico_3_descricao, link: dados.servico_3_link, icone: dados.servico_3_icone },
              ].map((service, index) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="bento-card group flex flex-col justify-between hover:border-emerald-500/30"
                >
                  <div className="space-y-4">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors"
                      style={{ backgroundColor: `${dados.cor_primaria}15`, color: dados.cor_primaria }}
                    >
                      <Icon name={service.icone} size={24} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg transition-colors" style={{ color: dados.cor_texto }}>{service.titulo}</h3>
                      <p className="text-sm text-neutral-500 leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                  <a 
                    id={`service-link-${service.id}`}
                    href={formatUrl(service.link)} 
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick(`Serviço: ${service.titulo}`, service.link)}
                    className="mt-6 text-sm font-bold flex items-center group/link" 
                    style={{ color: dados.cor_primaria }}
                  >
                    <span className="group-hover/link:mr-2 transition-all">Saber mais</span>
                    <LucideIcons.ArrowRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-all" />
                  </a>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Rodapé */}
          <section className="pt-8 text-center space-y-8">
            <div className="flex justify-center space-x-6">
              <a 
                id="footer-instagram"
                href={formatUrl(dados.instagram_link)} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackClick("Footer: Instagram", dados.instagram_link)}
                className="text-neutral-400 hover:text-pink-500 transition-colors"
              >
                <LucideIcons.Instagram size={24} />
              </a>
              <a 
                id="footer-linkedin"
                href={formatUrl(dados.linkedin_link)} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackClick("Footer: LinkedIn", dados.linkedin_link)}
                className="text-neutral-400 hover:text-blue-600 transition-colors"
              >
                <LucideIcons.Linkedin size={24} />
              </a>
              <a 
                id="footer-whatsapp"
                href={getTrackedWhatsAppUrl("Footer: WhatsApp")} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackClick("Footer: WhatsApp", dados.whatsapp_link)}
                className="text-neutral-400 hover:text-emerald-500 transition-colors"
              >
                <LucideIcons.MessageCircle size={24} />
              </a>
              <a 
                id="footer-email"
                href={formatUrl(dados.email)} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackClick("Footer: Email", dados.email)}
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <LucideIcons.Mail size={24} />
              </a>
            </div>
            <div className="text-neutral-300 text-xs uppercase tracking-widest">© {new Date().getFullYear()} {dados.nome}</div>
          </section>

        </div>
      </main>

    </div>
  );
}
