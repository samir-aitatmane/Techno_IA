import numpy as np

rng = np.random.default_rng(0)
# Couloir de 6 cases ; le trésor est en case 5. Actions : 0 = gauche, 1 = droite
nS, gamma, alpha, eps = 6, 0.9, 0.5, 0.2
Q = np.zeros((nS, 2))
for episode in range(500):
    s = 0
    while s != 5:
        a = rng.integers(2) if rng.random() < eps or Q[s, 0] == Q[s, 1] else Q[s].argmax()
        s2 = min(s + 1, 5) if a == 1 else max(s - 1, 0)
        r = 1.0 if s2 == 5 else 0.0
        cible = r + gamma * Q[s2].max() * (s2 != 5)
        Q[s, a] += alpha * (cible - Q[s, a])
        s = s2
print(Q[:5].round(3))
