import numpy as np

rng = np.random.default_rng(0)
# Données en dimension 1 : deux paquets, autour de -2 et de +2
centres, s0 = np.array([-2.0, 2.0]), 0.3

T = 200
beta = np.linspace(1e-4, 0.05, T)
alpha = 1 - beta
A = np.cumprod(alpha)

def bruit_ideal(x, t):
    # E[bruit | x_t], calculable exactement pour un mélange de gaussiennes
    v = A[t] * s0**2 + 1 - A[t]
    m = np.sqrt(A[t]) * centres
    logw = -(x[:, None] - m)**2 / (2 * v)
    w = np.exp(logw - logw.max(axis=1, keepdims=True))
    w /= w.sum(axis=1, keepdims=True)
    score = (w * (m - x[:, None]) / v).sum(axis=1)
    return -np.sqrt(1 - A[t]) * score

x = rng.normal(size=20000)               # bruit pur
for t in reversed(range(T)):
    e = bruit_ideal(x, t)
    x = (x - beta[t] / np.sqrt(1 - A[t]) * e) / np.sqrt(alpha[t])
    if t > 0:
        x += np.sqrt(beta[t]) * rng.normal(size=x.size)

print("part à droite :", (x > 0).mean().round(2))
print("centre droit :", x[x > 0].mean().round(2), "écart-type :", x[x > 0].std().round(2))
