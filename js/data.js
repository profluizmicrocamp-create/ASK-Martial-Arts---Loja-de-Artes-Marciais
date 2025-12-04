// Dados dos produtos da loja de artes marciais
const products = [
    {
        id: 1,
        name: "Luvas de Boxe Profissionais",
        category: "luvas",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        description: "Luvas de boxe profissionais com proteção superior. Ideal para treinos intensos e competições. Material de alta qualidade com acolchoamento reforçado.",
        longDescription: "As luvas de boxe profissionais são fabricadas com couro sintético de alta qualidade, oferecendo durabilidade e conforto. O acolchoamento interno é projetado para absorver impactos, protegendo suas mãos durante os treinos. Possuem fechamento com velcro ajustável para um encaixe perfeito. Disponíveis em vários tamanhos e cores.",
        sizes: ['P', 'M', 'G', 'GG']
    },
    {
        id: 2,
        name: "Luvas de Muay Thai",
        category: "luvas",
        price: 129.90,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        description: "Luvas específicas para Muay Thai com design ergonômico. Perfeitas para treinos de clinch e socos.",
        longDescription: "Luvas desenvolvidas especialmente para Muay Thai, com formato que permite melhor mobilidade para clinch e técnicas de cotovelo. Material resistente e acolchoamento distribuído estrategicamente para proteção durante treinos e competições.",
        sizes: ['P', 'M', 'G', 'GG']
    },
    {
        id: 3,
        name: "Protetor Bucal Profissional",
        category: "protetores",
        price: 45.90,
        image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400",
        description: "Protetor bucal moldável de alta qualidade. Proteção essencial para qualquer prática de artes marciais.",
        longDescription: "Protetor bucal profissional que se adapta perfeitamente à sua arcada dentária através de processo de moldagem térmica. Oferece proteção superior contra impactos e permite respiração natural durante os treinos.",
        sizes: ['Único']
    },
    {
        id: 4,
        name: "Caneleira de Muay Thai",
        category: "protetores",
        price: 79.90,
        image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400",
        description: "Caneleiras com proteção reforçada para canelas e pés. Essenciais para treinos de chutes.",
        longDescription: "Caneleiras profissionais com acolchoamento de alta densidade que protege canelas e pés durante treinos de chutes. Design anatômico que não limita a mobilidade. Fechamento ajustável com velcro.",
        sizes: ['P', 'M', 'G']
    },
    {
        id: 5,
        name: "Quimono de Jiu-Jitsu",
        category: "roupas",
        price: 199.90,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        description: "Quimono de Jiu-Jitsu de alta qualidade. Tecido resistente e durável para treinos intensos.",
        longDescription: "Quimono profissional de Jiu-Jitsu fabricado com tecido de alta gramatura, resistente a puxões e rasgos. Costuras reforçadas em pontos críticos. Disponível em várias cores e tamanhos. Ideal para iniciantes e avançados.",
        sizes: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5']
    },
    {
        id: 6,
        name: "Rash Guard de Compressão",
        category: "roupas",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        description: "Rash guard de compressão com proteção UV. Perfeito para treinos de Jiu-Jitsu e MMA.",
        longDescription: "Rash guard de alta qualidade com tecnologia de compressão que melhora a circulação e reduz fadiga muscular. Proteção UV 50+ e tecido que seca rapidamente. Design moderno e confortável.",
        sizes: ['P', 'M', 'G', 'GG']
    },
    {
        id: 7,
        name: "Shorts de MMA",
        category: "roupas",
        price: 119.90,
        image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400",
        description: "Shorts profissionais para MMA com design aerodinâmico. Liberdade de movimento total.",
        longDescription: "Shorts de MMA profissionais com tecido elástico de alta qualidade. Design que permite máxima liberdade de movimento para todas as técnicas. Reforço nas costuras e acabamento premium.",
        sizes: ['P', 'M', 'G', 'GG']
    },
    {
        id: 8,
        name: "Faixa de Jiu-Jitsu",
        category: "acessorios",
        price: 39.90,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        description: "Faixa oficial de Jiu-Jitsu em várias cores. Qualidade premium e durabilidade.",
        longDescription: "Faixa de Jiu-Jitsu oficial com tecido de alta qualidade que não desbota. Disponível em todas as cores do sistema de graduação. Comprimento adequado para todos os tamanhos.",
        sizes: ['Único']
    },
    {
        id: 9,
        name: "Corda de Pular Profissional",
        category: "acessorios",
        price: 34.90,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        description: "Corda de pular profissional para condicionamento. Ideal para aquecimento e cardio.",
        longDescription: "Corda de pular profissional com cabo ajustável e rolamentos de alta qualidade para movimento suave. Ideal para treinos de condicionamento, aquecimento e queima de calorias.",
        sizes: ['Único']
    },
    {
        id: 10,
        name: "Protetor de Tórax",
        category: "protetores",
        price: 149.90,
        image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400",
        description: "Protetor de tórax com acolchoamento reforçado. Proteção completa para treinos de contato.",
        longDescription: "Protetor de tórax profissional com acolchoamento de alta densidade que protege costelas e órgãos internos. Design ergonômico que não limita movimentos. Ajustável para diferentes tamanhos.",
        sizes: ['P', 'M', 'G']
    },
    {
        id: 11,
        name: "Luvas de Sparring",
        category: "luvas",
        price: 159.90,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        description: "Luvas de sparring com acolchoamento extra. Segurança máxima para treinos de contato.",
        longDescription: "Luvas de sparring profissionais com acolchoamento extra para máxima proteção durante treinos de contato. Aprovadas para competições. Material premium e durabilidade excepcional.",
        sizes: ['P', 'M', 'G', 'GG']
    },
    {
        id: 12,
        name: "Kit Iniciante Artes Marciais",
        category: "acessorios",
        price: 249.90,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        description: "Kit completo para iniciantes: luvas, protetor bucal e caneleiras. Tudo que você precisa para começar.",
        longDescription: "Kit completo para iniciantes em artes marciais, incluindo luvas de boxe, protetor bucal moldável e caneleiras. Tudo que você precisa para começar seus treinos com segurança e qualidade.",
        sizes: ['Único']
    }
];

// Categorias disponíveis
const categories = [
    { id: 'all', name: 'Todos', icon: '🏠' },
    { id: 'luvas', name: 'Luvas', icon: '🥊' },
    { id: 'protetores', name: 'Protetores', icon: '🛡️' },
    { id: 'roupas', name: 'Roupas', icon: '👕' },
    { id: 'acessorios', name: 'Acessórios', icon: '🎯' }
];

