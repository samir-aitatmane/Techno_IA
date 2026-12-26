import numpy as np

rng = np.random.default_rng(1)
x = np.r_[rng.normal(-2, 0.6, 300), rng.normal(1.5, 1.0, 700)]

pi, mu, var = np.array([0.5, 0.5]), np.array([-1.0, 1.0]), np.array([1.0, 1.0])
for it in range(200):
    # Étape E : à quel groupe appartient chaque point ?
    dens = pi * np.exp(-(x[:, None] - mu)**2 / (2 * var)) / np.sqrt(2 * np.pi * var)
    g = dens / dens.sum(axis=1, keepdims=True)
    # Étape M : on refait le portrait de chaque groupe
    N = g.sum(axis=0)
    mu = (g * x[:, None]).sum(axis=0) / N
    var = (g * (x[:, None] - mu)**2).sum(axis=0) / N
    pi = N / len(x)
print("poids", pi.round(2), "moyennes", mu.round(2), "écarts-types", np.sqrt(var).round(2))
