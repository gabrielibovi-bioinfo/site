# Histograma com padrão de publicação científica
# Pacotes: ggplot2
# Instalação (uma única vez, se necessário):
# install.packages("ggplot2")

library(ggplot2)

# 1. Exemplo reprodutível com dados simulados.
# Substitua este bloco pela leitura do seu arquivo e pela coluna de interesse.
set.seed(2026)
dados <- data.frame(
  concentracao = rlnorm(n = 180, meanlog = 2.3, sdlog = 0.35)
)

# Exemplo para dados reais:
# dados <- read.csv("meus_dados.csv")
# x <- dados[["concentracao"]]  # troque pelo nome exato da coluna

x <- dados$concentracao
x <- x[is.finite(x)]  # remove NA, NaN e Inf

if (length(x) < 2L) {
  stop("São necessárias pelo menos duas observações válidas.")
}

# 2. Largura de classe pela regra de Freedman-Diaconis:
# h = 2 * IQR(x) / n^(1/3)
n <- length(x)
largura_fd <- 2 * IQR(x) / (n^(1/3))

if (!is.finite(largura_fd) || largura_fd <= 0) {
  stop("A largura calculada é zero ou inválida. Verifique a variabilidade dos dados e escolha outra regra.")
}

# Alinha as bordas em múltiplos da largura estimada.
limite_inicial <- floor(min(x) / largura_fd) * largura_fd

# 3. Constrói o histograma.
grafico <- ggplot(data.frame(valor = x), aes(x = valor)) +
  geom_histogram(
    binwidth = largura_fd,
    boundary = limite_inicial,
    closed = "right",
    fill = "#C51B7D",
    color = "#8E0152",
    linewidth = 0.35
  ) +
  scale_y_continuous(
    name = "Frequência (n)",
    expand = expansion(mult = c(0, 0.05))
  ) +
  scale_x_continuous(
    name = "Concentração (unidade)",
    expand = expansion(mult = c(0.01, 0.02))
  ) +
  labs(
    title = NULL,
    subtitle = NULL,
    caption = NULL
  ) +
  theme_classic(
    base_size = 12,
    base_family = "Arial"
  ) +
  theme(
    axis.title = element_text(size = 12, color = "black"),
    axis.text = element_text(size = 10, color = "black"),
    axis.line = element_line(linewidth = 0.4, color = "black"),
    axis.ticks = element_line(linewidth = 0.4, color = "black"),
    plot.margin = margin(t = 8, r = 10, b = 8, l = 8),
    legend.position = "none"
  )

print(grafico)

# 4. Exporta em formatos adequados para manuscritos.
# TIFF a 600 dpi é aceito por muitas revistas; confira as instruções do periódico.
ggsave(
  filename = "figura_histograma.tiff",
  plot = grafico,
  width = 17.8,
  height = 12,
  units = "cm",
  dpi = 600,
  compression = "lzw"
)

ggsave(
  filename = "figura_histograma.png",
  plot = grafico,
  width = 17.8,
  height = 12,
  units = "cm",
  dpi = 300,
  bg = "white"
)

# 5. Estatísticas descritivas para acompanhar a figura.
# Use média/DP se apropriado; mediana/AIQ costuma ser mais informativa
# quando a distribuição é assimétrica.
cat("n válido:", n, "\n")
cat("Média:", mean(x), "\n")
cat("Desvio-padrão:", sd(x), "\n")
cat("Mediana:", median(x), "\n")
cat("AIQ:", IQR(x), "\n")
cat("Largura Freedman-Diaconis:", largura_fd, "\n")

# Alternativas para análise de sensibilidade:
# Scott: h = 3.5 * sd(x) / n^(1/3)
largura_scott <- 3.5 * sd(x) / (n^(1/3))

# Sturges: k = 1 + log2(n); largura aproximada = amplitude / k
k_sturges <- ceiling(1 + log2(n))
largura_sturges <- diff(range(x)) / k_sturges

cat("Largura Scott:", largura_scott, "\n")
cat("Número de classes (Sturges):", k_sturges, "\n")
cat("Largura aproximada (Sturges):", largura_sturges, "\n")
