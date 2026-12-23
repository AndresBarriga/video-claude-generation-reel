#!/usr/bin/env python3
"""La sexta chapa: cuánto se cae de verdad al fallar chapando. Uso: python3 cuentas.py
Alturas: separación máxima de EN 12572-1:2017 (sin el 10 % de tolerancia). Frenada: dos masas, cuerda elástica y rozamiento en el último mosquetón.
Se comprueba contra las pruebas de Schad (Univ. de Alabama): caída total ≈ 1,8 × la nominal y quien asegura sube ≈ 1 m, a pesos iguales."""
G = 9.81
EA = 21000.0      # N por unidad de alargamiento: cuerda de 8,5 kN de fuerza de choque (norma, 80 kg, factor 1,77)
ROCE = 1.8        # tensión lado escalador / lado asegurador en el último mosquetón (Schad: 1,7–1,9)
FRENO = 1.0       # altura del freno (m)
ARNES = 1.0       # del nudo a los pies, colgado (m)
def chapas(n=8):
    h, o = 3.10, []
    paso = lambda x: 1.0 if x <= 4 else 1.1 if x <= 5 else 1.2 if x <= 6 else 1.3 if x <= 7 else 1.4 if x <= 8 else 1.5 if x <= 10 else 2.0
    for _ in range(n): o.append(round(h, 2)); h += paso(h)
    return o
def frena(libre, arriba, h_ult, me=75.0, ma=75.0, dt=1e-4):
    """Devuelve (estira+cede, sube asegurador). libre = m de caída hasta tensar; arriba = m de cuerda del último seguro al nudo."""
    v, x, u, vu = (2 * G * libre) ** .5, 0.0, 0.0, 0.0   # x baja el escalador desde que tensa; u sube quien asegura
    la, lb = max(arriba, .3), h_ult - FRENO; best = 0; ub = 0
    for _ in range(int(3 / dt)):
        ext = x - u
        t = max(0.0, EA * ext / (la + lb / ROCE)) if ext > 0 else 0.0   # tensión en el lado de quien escala
        t2 = t / ROCE
        a = G - t / me; au = t2 / ma - G
        if u <= 0 and au < 0: au = 0; vu = max(0, vu)
        v += a * dt; vu += au * dt; x += v * dt; u = max(0, u + vu * dt)
        best = max(best, x); ub = max(ub, u)
        if v < 0: break
    return best, ub
def caso(nom, n, alto=1.05, comba=.5, me=75, ma=75, H=None):
    """Falla chapando la n-ésima. alto = m que queda la chapa por encima del nudo (1,05 brazo arriba; 0 a la cintura)."""
    H = H or chapas(); hn, hu = H[n - 1], H[n - 2]; nudo = hn - alto; arriba = (hn - hu) + alto
    sobre = nudo - hu; libre = sobre + arriba + comba
    fr, u = frena(libre, arriba, hu, me, ma); total = libre + fr; pies = nudo - ARNES - total
    print(f"{nom:52s} pies salen de {nudo-ARNES:4.1f} m · chapar {sobre+arriba:4.2f} + comba {comba:3.1f} + estira {fr-u:4.2f} + sube {u:4.2f} = {total:4.2f} m → pies a {pies:5.2f} m del suelo")
    return pies
if __name__ == "__main__":
    print("Chapas (m):", chapas())
    for nom in (1.3, 2.2, 3.2):
        f, u = frena(nom, nom / 2, 6.4, 70, 70); print(f"Control Schad: nominal {nom} → total {nom+f:.1f} ({(nom+f)/nom:.2f}×), sube {u:.2f}")
    for n in (3, 4, 5, 6, 7): caso(f"{n}.ª · brazo arriba, comba 0,5, mismo peso", n)
    print()
    caso("6.ª · comba 0", 6, comba=0); caso("6.ª · comba 1", 6, comba=1); caso("6.ª · comba 1,5", 6, comba=1.5); caso("6.ª · comba hasta el suelo (2 m)", 6, comba=2)
    caso("6.ª · comba 2, a la cintura", 6, alto=0, comba=2); caso("6.ª · comba 0,3, a la cintura", 6, alto=0, comba=.3)
    caso("6.ª · comba 2, asegura 60 kg a 75", 6, comba=2, ma=60); caso("6.ª · comba 1, asegura 60 kg a 75", 6, comba=1, ma=60); caso("6.ª · comba 0,3, asegura 60 a 75", 6, comba=.3, ma=60)
    caso("6.ª · comba 2, asegura fijo", 6, comba=2, ma=1e6)
    caso("7.ª · comba 2", 7, comba=2); caso("7.ª · comba 2, asegura 60 a 75", 7, comba=2, ma=60)
    print("\nDos formas de contar lo que se cae DESPUÉS de tensar (estira + sube): modelo y medido (Schad: total 1,8 × la caída libre hasta 3,2 m; por encima, +2,6 m fijos)")
    H = chapas(); pies0 = H[5] - 1.05 - ARNES
    for c in (0, .5, 1, 1.5, 2):
        lib = 2.8 + c; f, _ = frena(lib, 2.45, H[4]); med = min(.8 * lib, 2.6)
        print(f"  6.ª, brazo arriba, comba {c:3.1f}: libre {lib:.1f} → pies a {pies0-lib-f:5.2f} m (modelo) / {pies0-lib-med:5.2f} m (medido)")
    print("  Vídeo, redondeado: 3 (chapar) + 2 (comba) + 2 (estira y sube) = 7 m = lo que hay bajo los pies. Sin chapar 3 m del suelo, sin comba 2, sin estirón 2.")
    B = [2.8 + 1.1 * i for i in range(8)]; print("\nPared más junta (2,8 + 1,1 m):", [round(b, 1) for b in B])
    for c in (0, .5, 1, 1.5, 2): caso(f"6.ª · comba {c}", 6, comba=c, H=B)
