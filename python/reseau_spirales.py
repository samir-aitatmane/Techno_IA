import numpy as np

rng = np.random.default_rng(0)

# Données : deux spirales entremêlées, une par classe
n = 200
t = np.linspace(0.5, 3 * np.pi, n)
A = np.c_[t * np.cos(t), t * np.sin(t)]
X = np.r_[A, -A] / 10 + rng.normal(scale=0.02, size=(2 * n, 2))
y = np.r_[np.zeros(n, int), np.ones(n, int)]

# Initialisation de He
tailles = [2, 64, 64, 2]
W = [rng.normal(size=(a, b)) * np.sqrt(2 / a)
     for a, b in zip(tailles[:-1], tailles[1:])]
b = [np.zeros(k) for k in tailles[1:]]

def aller(X):
    a, zs, acts = X, [], [X]
    for l in range(3):
        z = a @ W[l] + b[l]
        a = np.maximum(z, 0) if l < 2 else z
        zs.append(z); acts.append(a)
    return zs, acts

def perte_et_gradients(X, y):
    zs, acts = aller(X)
    s = zs[-1] - zs[-1].max(axis=1, keepdims=True)
    p = np.exp(s); p /= p.sum(axis=1, keepdims=True)
    m = len(y)
    L = -np.log(p[np.arange(m), y]).mean()
    d = p.copy(); d[np.arange(m), y] -= 1; d /= m   # p - vérité
    gW, gb = [None] * 3, [None] * 3
    for l in reversed(range(3)):
        gW[l] = acts[l].T @ d
        gb[l] = d.sum(axis=0)
        if l > 0:
            d = (d @ W[l].T) * (zs[l - 1] > 0)
    return L, gW, gb

# Vérification numérique d'une dérivée
L, gW, gb = perte_et_gradients(X, y)
eps = 1e-5
W[1][3, 5] += eps; Lp = perte_et_gradients(X, y)[0]
W[1][3, 5] -= 2 * eps; Lm = perte_et_gradients(X, y)[0]
W[1][3, 5] += eps
print("écart :", abs((Lp - Lm) / (2 * eps) - gW[1][3, 5]))

# Entraînement avec Adam
P = W + b
m1 = [np.zeros_like(p) for p in P]
m2 = [np.zeros_like(p) for p in P]
for k in range(1, 2001):
    L, gW, gb = perte_et_gradients(X, y)
    for i, g in enumerate(gW + gb):
        m1[i] = 0.9 * m1[i] + 0.1 * g
        m2[i] = 0.999 * m2[i] + 0.001 * g**2
        P[i] -= 0.003 * (m1[i] / (1 - 0.9**k)) / (
            np.sqrt(m2[i] / (1 - 0.999**k)) + 1e-8)
    if k % 500 == 0:
        juste = (aller(X)[1][-1].argmax(axis=1) == y).mean()
        print(k, "perte", round(L, 4), "exactitude", juste)
