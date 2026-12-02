/* Banque « réflexes » du mode Sprint : formules, lecture de sorties R, seuils, décisions.
   Formats : {t, q, o:[bonne, ...fausses], e}  ·  {t, q, tf:true|false, e}  ·  {t, q, out, ok:[sous-chaînes des lignes justes], e} */
window.ECO = window.ECO || {};

const R_ADF = `Test regression trend
lm(formula = z.diff ~ z.lag.1 + 1 + tt + z.diff.lag)

              Estimate Std. Error t value Pr(>|t|)
(Intercept)   0.215400   0.081900   2.630   0.0091
z.lag.1      -0.041200   0.015600  -2.642   0.0088
tt            0.000120   0.000057   2.099   0.0368
z.diff.lag    0.312000   0.061000   5.115  5.9e-07

Value of test-statistic is: -2.642 2.951 4.117

Critical values for test statistics:
      1pct  5pct 10pct
tau3 -3.98 -3.43 -3.13
phi2  6.15  4.71  4.05
phi3  8.34  6.30  5.36`;

const R_ADF2 = `Test regression drift
lm(formula = z.diff ~ z.lag.1 + 1 + z.diff.lag)

              Estimate Std. Error t value Pr(>|t|)
(Intercept)   0.004100   0.002300   1.783   0.0757
z.lag.1      -0.012300   0.008100  -1.519   0.1299
z.diff.lag    0.287000   0.058000   4.948  1.3e-06

Value of test-statistic is: -1.519 1.402

Critical values for test statistics:
      1pct  5pct 10pct
tau2 -3.44 -2.87 -2.57
phi1  6.47  4.61  3.79`;

const R_ARIMA = `Call:
arima(x = d_lrigs, order = c(1, 0, 1))

Coefficients:
         ar1      ma1  intercept
      0.4521  -0.8013     0.0021
s.e.  0.0912   0.0587     0.0015

sigma^2 estimated as 0.000704:  log likelihood = 812.4,  aic = -1616.8`;

const R_LB = `	Box-Ljung test

data:  residuals(fit)
X-squared = 12.071, df = 10, p-value = 0.2805`;

const R_ARCH = `	ARCH LM-test; Null hypothesis: no ARCH effects

data:  residuals(fit)
Chi-squared = 21.84, df = 2, p-value = 1.81e-05`;

const R_JB = `	Jarque Bera Test

data:  residuals(fit)
X-squared = 245.31, df = 2, p-value < 2.2e-16`;

const R_KPSS = `#######################
# KPSS Unit Root Test #
#######################

Test is of type: mu with 5 lags.

Value of test-statistic is: 0.0683

Critical value for a significance level of:
                10pct  5pct 2.5pct  1pct
critical values 0.347 0.463  0.574 0.739`;

const R_VAR = `Estimation results for equation d_lP:
=====================================
d_lP = d_lP.l1 + d_lrigs.l1 + const

            Estimate Std. Error t value Pr(>|t|)
d_lP.l1     0.268900   0.051200   5.252  2.6e-07
d_lrigs.l1 -1.098000   0.201000  -5.463  8.9e-08
const       0.001200   0.004900   0.245    0.807

Covariance matrix of residuals:
             d_lP   d_lrigs
d_lP     0.009303 0.0004120
d_lrigs  0.000412 0.0007038`;

const R_GRANGER = `$Granger

	Granger causality H0: d_lrigs do not Granger-cause d_lP

data:  VAR object var1
F-Test = 29.845, df1 = 1, df2 = 728, p-value = 6.6e-08`;

const R_JOH = `######################
# Johansen-Procedure #
######################

Test type: trace statistic , with linear trend

Values of teststatistic and critical values of test:

          test 10pct  5pct  1pct
r <= 1 |  5.75  6.50  8.18 11.65
r = 0  | 58.12 15.66 17.95 23.52`;

ECO.reflex = [
/* ======== Exercice I : formules ARMA ======== */
{t:'Formule',q:`ρ(2) d'un MA(2) x<sub>t</sub> = ε<sub>t</sub> + θ<sub>1</sub>ε<sub>t−1</sub> + θ<sub>2</sub>ε<sub>t−2</sub> ?`,o:[`θ<sub>2</sub> / (1 + θ<sub>1</sub>² + θ<sub>2</sub>²)`,`θ<sub>2</sub> / (1 + θ<sub>2</sub>²)`,`θ<sub>1</sub>θ<sub>2</sub> / (1 + θ<sub>1</sub>² + θ<sub>2</sub>²)`,`θ<sub>2</sub>`],e:`γ(2) = σ²θ<sub>2</sub> et γ(0) = σ²(1 + θ<sub>1</sub>² + θ<sub>2</sub>²).`},
{t:'Formule',q:`ρ(1) d'un MA(2) ?`,o:[`θ<sub>1</sub>(1 + θ<sub>2</sub>) / (1 + θ<sub>1</sub>² + θ<sub>2</sub>²)`,`θ<sub>1</sub> / (1 + θ<sub>1</sub>²)`,`(θ<sub>1</sub> + θ<sub>2</sub>) / (1 + θ<sub>1</sub>² + θ<sub>2</sub>²)`,`θ<sub>1</sub>θ<sub>2</sub> / (1 + θ<sub>1</sub>² + θ<sub>2</sub>²)`],e:`γ(1) = σ²(θ<sub>1</sub> + θ<sub>1</sub>θ<sub>2</sub>) : produits des coefficients décalés d'un cran (1·θ<sub>1</sub> + θ<sub>1</sub>·θ<sub>2</sub>).`},
{t:'Formule',q:`ρ(3) d'un MA(2) ?`,o:[`0`,`θ<sub>2</sub>ρ(1)`,`θ<sub>1</sub>θ<sub>2</sub>`,`ρ(2)²`],e:`Un MA(q) a ρ(h) = 0 pour h &gt; q. Point gratuit au partiel.`},
{t:'Formule',q:`γ(0) d'un MA(1) x<sub>t</sub> = ε<sub>t</sub> + θε<sub>t−1</sub> ?`,o:[`σ²(1 + θ²)`,`σ² / (1 − θ²)`,`σ²(1 + θ)`,`σ²θ`],e:`V(ε<sub>t</sub>) + θ²V(ε<sub>t−1</sub>), les ε sont non corrélés.`},
{t:'Formule',q:`ρ(1) d'un MA(1) ?`,o:[`θ / (1 + θ²)`,`θ`,`θ / (1 − θ²)`,`θ²`],e:`γ(1) = θσ², γ(0) = σ²(1 + θ²). Toujours |ρ(1)| ≤ 0.5.`},
{t:'Formule',q:`ρ(h) d'un AR(1) x<sub>t</sub> = φx<sub>t−1</sub> + ε<sub>t</sub> ?`,o:[`φ<sup>h</sup>`,`φ / (1 + φ²)`,`hφ`,`0 pour h ≥ 2`],e:`Décroissance géométrique : ρ(h) = φρ(h−1).`},
{t:'Formule',q:`γ(0) d'un AR(1) ?`,o:[`σ² / (1 − φ²)`,`σ²(1 + φ²)`,`σ² / (1 − φ)`,`σ²φ`],e:`γ(0) = φ²γ(0) + σ².`},
{t:'Formule',q:`ρ(1) d'un AR(2) ?`,o:[`φ<sub>1</sub> / (1 − φ<sub>2</sub>)`,`φ<sub>1</sub>`,`φ<sub>1</sub> + φ<sub>2</sub>`,`φ<sub>1</sub> / (1 + φ<sub>2</sub>)`],e:`ρ(1) = φ<sub>1</sub> + φ<sub>2</sub>ρ(1) (Yule-Walker avec ρ(−1) = ρ(1)).`},
{t:'Formule',q:`ρ(2) d'un AR(2) ?`,o:[`φ<sub>1</sub>ρ(1) + φ<sub>2</sub>`,`φ<sub>2</sub>`,`φ<sub>1</sub>² + φ<sub>2</sub>`,`ρ(1)²`],e:`Yule-Walker : ρ(h) = φ<sub>1</sub>ρ(h−1) + φ<sub>2</sub>ρ(h−2), avec ρ(0) = 1.`},
{t:'Formule',q:`E(x<sub>t</sub>) pour x<sub>t</sub> = c + φ<sub>1</sub>x<sub>t−1</sub> + φ<sub>2</sub>x<sub>t−2</sub> + ε<sub>t</sub> + θε<sub>t−1</sub> ?`,o:[`c / (1 − φ<sub>1</sub> − φ<sub>2</sub>)`,`c`,`c / (1 − φ<sub>1</sub> − φ<sub>2</sub> + θ)`,`c / (1 + θ)`],e:`On prend l'espérance des deux côtés : la partie MA disparaît (E(ε) = 0).`},
{t:'Formule',q:`E(x<sub>t</sub>) pour un MA(2) avec constante c ?`,o:[`c`,`c / (1 − θ<sub>1</sub> − θ<sub>2</sub>)`,`0`,`c / (1 + θ<sub>1</sub> + θ<sub>2</sub>)`],e:`Un MA pur : E(x) = c directement.`},
{t:'Formule',q:`ARMA(1,1) : pour h ≥ 2, γ(h) = ?`,o:[`φγ(h−1)`,`0`,`θγ(h−1)`,`(φ + θ)γ(h−1)`],e:`Au-delà de q = 1, la partie MA ne joue plus : même récurrence qu'un AR(1).`},
{t:'Formule',q:`ARMA(1,1) : E(x<sub>t</sub>ε<sub>t−1</sub>) = ?`,o:[`(φ + θ)σ²`,`σ²`,`θσ²`,`0`],e:`x<sub>t</sub> = φx<sub>t−1</sub> + ε<sub>t</sub> + θε<sub>t−1</sub> et E(x<sub>t−1</sub>ε<sub>t−1</sub>) = σ². C'est la 1<sup>re</sup> étape du corrigé 2025.`},
{t:'Formule',q:`ARMA(1,1) : γ(1) = ?`,o:[`φγ(0) + θσ²`,`φγ(0)`,`φγ(0) + (φ + θ)σ²`,`θγ(0)`],e:`E(x<sub>t</sub>x<sub>t−1</sub>) : φγ(0) + θE(ε<sub>t−1</sub>x<sub>t−1</sub>) = φγ(0) + θσ².`},
{t:'Formule',q:`ARMA(1,1) : γ(0) = ?`,o:[`φγ(1) + σ² + θ(φ + θ)σ²`,`φγ(1) + σ²`,`σ²(1 + θ²) / (1 − φ²)`,`φ²γ(0) + σ²`],e:`E(x<sub>t</sub>·x<sub>t</sub>) avec E(x<sub>t</sub>ε<sub>t</sub>) = σ² et E(x<sub>t</sub>ε<sub>t−1</sub>) = (φ + θ)σ².`},
{t:'Racines',q:`Racine de 1 − 0.8L ?`,o:[`1.25`,`0.8`,`−1.25`,`−0.8`],e:`1 − 0.8z = 0 ⇒ z = 1/0.8 = 1.25. Erreur du corrigé 2025 : ce n'est pas −1.25.`},
{t:'Racines',q:`Racine de 1 + 0.4L ?`,o:[`−2.5 (module 2.5)`,`2.5`,`0.4`,`−0.4`],e:`1 + 0.4z = 0 ⇒ z = −1/0.4 = −2.5 : module &gt; 1.`},
{t:'Racines',q:`θ<sub>2</sub>z² + θ<sub>1</sub>z + 1 a Δ &lt; 0. Module des racines ?`,o:[`1 / √θ<sub>2</sub>`,`√θ<sub>2</sub>`,`−θ<sub>1</sub> / 2θ<sub>2</sub>`,`√Δ / 2θ<sub>2</sub>`],e:`Produit des racines = 1/θ<sub>2</sub> = |z|² (racines conjuguées).`},
{t:'Racines',q:`Stationnarité d'un ARMA : condition ?`,o:[`Racines du polynôme AR de module &gt; 1`,`Racines du polynôme MA de module &gt; 1`,`Racines du polynôme AR de module &lt; 1`,`|θ| &lt; 1`],e:`Le MA porte l'inversibilité, l'AR la stationnarité.`},
{t:'Racines',q:`Sur le graphe <code>autoplot(fit)</code> de R, les points doivent être…`,o:[`dans le cercle unité (R trace les inverses des racines)`,`hors du cercle unité`,`sur le cercle unité`,`sur l'axe réel`],e:`Inverse des racines dans le cercle ⇔ racines hors du cercle.`},
{t:'Réflexe',q:`MA(2) : stationnaire ?`,tf:true,e:`Un MA(q) fini est toujours stationnaire : il suffit de l'écrire (0.25 pt).`},
{t:'Réflexe',q:`Un AR(p) est toujours inversible.`,tf:true,e:`Il n'a pas de polynôme MA à inverser.`},
{t:'Réflexe',q:`Un MA(1) peut avoir |ρ(1)| = 0.7.`,tf:false,e:`|θ/(1 + θ²)| ≤ 0.5 pour tout θ.`},
{t:'Réflexe',q:`Pour γ(h) d'un ARMA, on travaille d'abord sur le processus centré (sans la constante).`,tf:true,e:`La constante ne change pas les autocovariances : on pose y = x − E(x).`},
{t:'Réflexe',q:`Le barème 2023 donne 0 au bloc des corrélations si une seule valeur est fausse.`,tf:true,e:`Vérifie |ρ| ≤ 1 et ρ(h) = 0 après q pour un MA(q).`},

/* ======== Prévisions ======== */
{t:'Prévision',q:`Pour prévoir, les ε<sub>t</sub> futurs sont remplacés par…`,o:[`0`,`le dernier résidu ε̂<sub>T</sub>`,`σ`,`leur moyenne empirique`],e:`E(ε<sub>T+h</sub> | passé) = 0 ; les ε passés sont remplacés par les résidus estimés.`},
{t:'Prévision',q:`MA(2) avec constante c : x̂<sub>T</sub>(3) = ?`,o:[`c`,`c + θ<sub>2</sub>ε<sub>T</sub>`,`0`,`c + θ<sub>1</sub>ε<sub>T</sub> + θ<sub>2</sub>ε<sub>T−1</sub>`],e:`Au-delà de q = 2, plus aucun ε connu : la prévision vaut la moyenne.`},
{t:'Prévision',q:`MA(2) : x̂<sub>T</sub>(2) = ?`,o:[`c + θ<sub>2</sub>ε<sub>T</sub>`,`c + θ<sub>1</sub>ε<sub>T</sub>`,`c`,`c + θ<sub>1</sub>ε<sub>T</sub> + θ<sub>2</sub>ε<sub>T−1</sub>`],e:`x<sub>T+2</sub> = c + ε<sub>T+2</sub> + θ<sub>1</sub>ε<sub>T+1</sub> + θ<sub>2</sub>ε<sub>T</sub> : seul ε<sub>T</sub> est connu.`},
{t:'Prévision',q:`ARMA(1,1) sans constante : x̂<sub>T</sub>(1) = ?`,o:[`φx<sub>T</sub> + θε̂<sub>T</sub>`,`φx<sub>T</sub>`,`θε̂<sub>T</sub>`,`φx<sub>T</sub> + θε̂<sub>T+1</sub>`],e:`ε<sub>T+1</sub> → 0, ε<sub>T</sub> → résidu estimé.`},
{t:'Prévision',q:`ARMA(1,1) : x̂<sub>T</sub>(2) = ?`,o:[`φ x̂<sub>T</sub>(1)`,`φ x̂<sub>T</sub>(1) + θε̂<sub>T</sub>`,`φ²x<sub>T</sub>`,`0`],e:`Après h = 1, la partie MA ne sert plus.`},
{t:'Prévision',q:`Le modèle porte sur d = Δlog P. Comment retrouver P̂<sub>T+1</sub> ?`,o:[`exp(log P<sub>T</sub> + d̂<sub>T+1</sub>)`,`P<sub>T</sub> + d̂<sub>T+1</sub>`,`P<sub>T</sub> × d̂<sub>T+1</sub>`,`exp(d̂<sub>T+1</sub>)`],e:`l̂<sub>T+1</sub> = l<sub>T</sub> + d̂<sub>T+1</sub>, puis on repasse en niveau par exp (2022).`},
{t:'Prévision',q:`MAE = ?`,o:[`(1/H) Σ |x<sub>t</sub> − x̂<sub>t</sub>|`,`(1/H) Σ (x<sub>t</sub> − x̂<sub>t</sub>)²`,`√((1/H) Σ (x<sub>t</sub> − x̂<sub>t</sub>)²)`,`Σ (x<sub>t</sub> − x̂<sub>t</sub>)`],e:`Mean Absolute Error : moyenne des erreurs en valeur absolue.`},
{t:'Prévision',q:`Prévision naïve (marche aléatoire) de x<sub>t+1</sub> ?`,o:[`x<sub>t</sub>`,`la moyenne de la série`,`0`,`x<sub>t</sub> + x<sub>t−1</sub>`],e:`On prolonge la dernière valeur observée.`},
{t:'Prévision',q:`MAE du modèle 0.0165, MAE naïve 0.0117. Conclusion ?`,o:[`La prévision naïve est meilleure`,`Le modèle est meilleur`,`On ne peut rien dire sans test`,`Les deux se valent`],e:`Plus petite MAE = meilleure prévision. C'était le cas en 2025 : il faut l'écrire tel quel.`},
{t:'Prévision',q:`Jarque-Bera rejette la normalité. L'intervalle x̂ ± 1.96σ̂ est…`,o:[`trop étroit (queues épaisses)`,`trop large`,`exact`,`biaisé vers le haut`],e:`La normalité sert à justifier le 1.96 ; avec des queues épaisses, il faudrait un quantile plus grand.`},
{t:'Prévision',q:`Quand h → ∞, la prévision d'un ARMA stationnaire tend vers…`,o:[`E(x<sub>t</sub>)`,`0`,`x<sub>T</sub>`,`+∞`],e:`L'effet des conditions initiales s'éteint.`},

/* ======== ADF / KPSS : seuils et stratégie ======== */
{t:'Seuil',q:`Seuil 5 % de t<sub>ADF</sub>, modèle [3] (constante + tendance), T ≈ 100 ?`,o:[`−3.45`,`−2.89`,`−1.95`,`−1.96`],e:`Table de Dickey-Fuller : [3] −3.45, [2] −2.89, [1] −1.95.`},
{t:'Seuil',q:`Seuil 5 % de t<sub>ADF</sub>, modèle [2] (constante) ?`,o:[`−2.89`,`−3.45`,`−1.95`,`1.96`],e:`T = 100 : −2.89 ; T = 250 : −2.88.`},
{t:'Seuil',q:`Seuil 5 % de t<sub>ADF</sub>, modèle [1] (ni constante ni tendance) ?`,o:[`−1.95`,`−1.96`,`−2.89`,`−3.45`],e:`Attention : −1.95 (DF), pas −1.96 (Student).`},
{t:'Seuil',q:`RU <b>non rejetée</b> dans le modèle [3]. Seuil de |t<sub>b</sub>| pour la tendance ?`,o:[`3.14`,`1.96`,`2.86`,`3.45`],e:`Sous H<sub>0</sub> de racine unitaire, t<sub>b</sub> ne suit pas une Student : table spécifique (3.14 pour T = 100).`},
{t:'Seuil',q:`RU <b>non rejetée</b> dans le modèle [2]. Seuil de |t<sub>c</sub>| pour la constante ?`,o:[`2.86`,`1.96`,`3.14`,`2.89`],e:`Table des t<sub>c</sub> (modèle [2], T = 100) : 2.86.`},
{t:'Seuil',q:`RU <b>rejetée</b> dans le modèle [3]. Seuil de |t<sub>b</sub>| ?`,o:[`1.96`,`3.14`,`3.45`,`2.86`],e:`Série stationnaire ⇒ les t suivent asymptotiquement une normale.`},
{t:'Stratégie',q:`Ordre de la stratégie séquentielle ADF ?`,o:[`[3] → [2] → [1]`,`[1] → [2] → [3]`,`[2] → [3] → [1]`,`On choisit le modèle par AIC`],e:`On part du plus général (constante + tendance) et on simplifie.`},
{t:'Stratégie',q:`H<sub>0</sub> du test ADF ?`,o:[`ρ = 0 : racine unitaire`,`ρ &lt; 0 : stationnaire`,`La série est stationnaire`,`b = 0`],e:`H<sub>1</sub> : ρ &lt; 0. Test unilatéral à gauche.`},
{t:'Stratégie',q:`On rejette la racine unitaire quand…`,o:[`t<sub>ADF</sub> &lt; seuil (plus négatif)`,`|t<sub>ADF</sub>| &gt; 1.96`,`t<sub>ADF</sub> &gt; seuil`,`la p-value de z.lag.1 &lt; 5 %`],e:`Unilatéral à gauche, table DF. Les p-values de la régression ne sont pas valides pour z.lag.1.`},
{t:'Stratégie',q:`Modèle [3] : RU non rejetée, |t<sub>b</sub>| &lt; 3.14. On fait quoi ?`,o:[`On passe au modèle [2]`,`On conclut TS`,`On conclut DS avec dérive`,`On s'arrête : I(1)`],e:`La tendance n'est pas significative : on l'enlève.`},
{t:'Stratégie',q:`Modèle [3] : RU rejetée et |t<sub>b</sub>| &gt; 1.96. Conclusion ?`,o:[`Processus TS (stationnaire autour d'une tendance)`,`DS avec dérive`,`Marche aléatoire`,`On passe au modèle [2]`],e:`On s'arrête : stationnarisation par régression sur le temps.`},
{t:'Stratégie',q:`Modèle [2] : RU non rejetée et |t<sub>c</sub>| &gt; 2.86. Conclusion ?`,o:[`DS avec dérive`,`DS sans dérive`,`TS`,`I(0) + c`],e:`Racine unitaire + constante = marche aléatoire avec dérive.`},
{t:'Stratégie',q:`Modèle [1] : RU non rejetée. Conclusion ?`,o:[`DS sans dérive (marche aléatoire)`,`TS`,`DS avec dérive`,`Stationnaire de moyenne nulle`],e:`C'est la conclusion des 3 annales.`},
{t:'Réflexe',q:`Dans les trois annales, la série en niveau est DS sans dérive.`,tf:true,e:`2022, 2023, 2025 : t<sub>ADF</sub> jamais sous le seuil, ni b ni c significatifs.`},
{t:'Réflexe',q:`Pour stationnariser un processus DS, on le différencie.`,tf:true,e:`TS : on régresse sur le temps. DS : on différencie.`},
{t:'Réflexe',q:`Différencier un processus TS est sans conséquence.`,tf:false,e:`On crée un MA(1) non inversible (ρ(1) = −0.5).`},
{t:'Seuil',q:`KPSS type <code>mu</code> : seuil 5 % ?`,o:[`0.463`,`0.146`,`0.347`,`1.96`],e:`mu (constante) : 0.463 ; tau (tendance) : 0.146.`},
{t:'Seuil',q:`KPSS type <code>tau</code> : seuil 5 % ?`,o:[`0.146`,`0.463`,`0.216`,`0.119`],e:`tau = avec tendance.`},
{t:'Stratégie',q:`H<sub>0</sub> du test KPSS ?`,o:[`La série est stationnaire`,`Racine unitaire`,`Absence d'autocorrélation`,`Normalité`],e:`Hypothèses inversées par rapport à ADF : on rejette si LM &gt; seuil.`},
{t:'Réflexe',q:`KPSS sur d_lrigs ne rejette pas : lrigs est I(1), ce qui confirme ADF.`,tf:true,e:`Une seule différenciation suffit à stationnariser.`},

/* ======== Lecture de sorties R ======== */
{t:'Sortie R',q:`Clique sur la ligne qui donne t<sub>ADF</sub>.`,out:R_ADF,ok:['z.lag.1','Value of test-statistic'],e:`<code>z.lag.1</code> est ρ : sa t value (−2.642) est t<sub>ADF</sub>, reprise en 1<sup>er</sup> dans « Value of test-statistic ».`},
{t:'Sortie R',q:`Clique sur la ligne du coefficient de la tendance b.`,out:R_ADF,ok:['tt '],e:`<code>tt</code> = tendance. Son t (2.099) se compare à 3.14 si la RU n'est pas rejetée.`},
{t:'Sortie R',q:`Clique sur la ligne du seuil auquel comparer t<sub>ADF</sub>.`,out:R_ADF,ok:['tau3'],e:`<code>tau3</code> = seuils de t<sub>ADF</sub> du modèle [3] : 5 % → −3.43. Les lignes phi sont des tests joints (hors programme du partiel).`},
{t:'Sortie R',q:`Clique sur la ligne des retards ajoutés pour blanchir les résidus.`,out:R_ADF,ok:['z.diff.lag '],e:`Ce sont les Δx<sub>t−j</sub> de l'ADF « augmenté ».`},
{t:'Sortie R',q:`Clique sur la ligne à utiliser pour décider si la constante reste (modèle [2]).`,out:R_ADF2,ok:['(Intercept)'],e:`t<sub>c</sub> = 1.783 &lt; 2.86 (RU non rejetée) : constante non significative ⇒ modèle [1].`},
{t:'Sortie R',q:`Dans cette sortie, t = 2.099 pour tt avec p-value 0.0368. La tendance est-elle significative ?`,out:R_ADF,o:[`Non : RU non rejetée, on compare 2.099 à 3.14`,`Oui : p-value &lt; 5 %`,`Oui : 2.099 &gt; 1.96`,`On ne peut pas savoir`],e:`Piège classique : la p-value de R suppose une Student, invalide sous H<sub>0</sub> de racine unitaire.`},
{t:'Sortie R',q:`Modèle [2] ci-dessous : t<sub>ADF</sub> = −1.519. Décision ?`,out:R_ADF2,o:[`Non-rejet de la RU (−1.519 &gt; −2.87)`,`Rejet de la RU`,`Rejet car p-value 0.13`,`Il faut le modèle [3]`],e:`On lit la ligne tau2, colonne 5pct.`},
{t:'Sortie R',q:`Clique sur la ligne où lire le coefficient MA.`,out:R_ARIMA,ok:['0.4521  -0.8013'],e:`ma1 = −0.8013. R écrit x<sub>t</sub> = φx<sub>t−1</sub> + ε<sub>t</sub> + θε<sub>t−1</sub> : on garde le signe affiché.`},
{t:'Sortie R',q:`Clique sur la ligne des écarts-types (pour calculer les t).`,out:R_ARIMA,ok:['s.e.'],e:`t = coef / s.e. : ar1 → 0.4521/0.0912 = 4.96 ; ma1 → 13.65.`},
{t:'Sortie R',q:`Clique sur la ligne où lire σ̂² du modèle.`,out:R_ARIMA,ok:['sigma^2'],e:`σ̂² = 0.000704 : sert pour les intervalles de prévision.`},
{t:'Sortie R',q:`La constante (intercept 0.0021, s.e. 0.0015) est-elle significative ?`,out:R_ARIMA,o:[`Non : t ≈ 1.4 &lt; 1.96`,`Oui : t ≈ 1.4 &gt; 1`,`Oui : elle est positive`,`On compare à −2.89`],e:`Coefficients d'un ARMA stationnaire : seuil normal 1.96.`},
{t:'Sortie R',q:`Clique sur la statistique de Ljung-Box.`,out:R_LB,ok:['X-squared'],e:`Q* = 12.071 (le corrigé 2023 recopie 12.791 par erreur).`},
{t:'Sortie R',q:`Les résidus viennent d'un AR(1). Le df = 10 affiché par R est-il le bon ?`,out:R_LB,o:[`Non : χ²(10 − 1) = χ²(9), seuil 16.919`,`Oui : χ²(10), seuil 18.307`,`Non : χ²(11)`,`Oui, R corrige automatiquement`],e:`Sans fitdf, R ne retire pas p + q. Sur résidus d'ARMA(p,q) : k − p − q.`},
{t:'Sortie R',q:`Clique sur la statistique du test ARCH.`,out:R_ARCH,ok:['Chi-squared'],e:`LM = T·R² = 21.84 &gt; χ²(2) = 5.99 : effet ARCH.`},
{t:'Sortie R',q:`Test ARCH ci-dessous. Que proposer ?`,out:R_ARCH,o:[`Modéliser la variance par un GARCH(1,1)`,`Ajouter un retard AR`,`Différencier la série`,`Rien, le modèle est validé`],e:`H<sub>0</sub> d'homoscédasticité rejetée (p ≈ 0) : variance conditionnelle à modéliser.`},
{t:'Sortie R',q:`Jarque-Bera ci-dessous. Conséquence ?`,out:R_JB,o:[`Normalité rejetée : on garde le modèle, mais les intervalles gaussiens sont trop étroits`,`Il faut changer d'ARMA`,`Il y a un effet ARCH`,`Les résidus sont autocorrélés`],e:`JB ~ χ²(2), seuil 5.99. La non-normalité n'invalide pas le modèle.`},
{t:'Sortie R',q:`Clique sur le seuil 5 % du test KPSS.`,out:R_KPSS,ok:['critical values'],e:`Ligne « critical values », colonne 5pct : 0.463. Ici 0.0683 &lt; 0.463 ⇒ stationnaire.`},
{t:'Sortie R',q:`Clique sur le coefficient de d_lrigs dans l'équation de d_lP (coefficient croisé).`,out:R_VAR,ok:['d_lrigs.l1'],e:`a<sub>12</sub> = −1.098 : c'est lui que teste Granger « d_lrigs ne cause pas d_lP ».`},
{t:'Sortie R',q:`Clique sur la ligne où lire σ₁² (variance du résidu de d_lP).`,out:R_VAR,ok:['d_lP     0.009303'],e:`Diagonale de la matrice de covariance : σ₁² = 0.009303, σ₁₂ = 0.000412.`},
{t:'Sortie R',q:`Dans cette sortie, le choc structurel w₂ = e₂ − λe₁ avec λ = …`,out:R_VAR,o:[`0.000412 / 0.009303`,`0.000412 / 0.0007038`,`0.000412 / √0.009303`,`0.0007038 / 0.009303`],e:`λ = σ₁₂/σ₁² ≈ 0.0443 (le corrigé 2025 arrondit à 0.0430).`},
{t:'Sortie R',q:`Réponse de d_lrigs à h = 0 au choc w₁ (1 écart-type) : quel calcul ?`,out:R_VAR,o:[`0.000412 / √0.009303`,`√0.0007038`,`0.000412 / 0.009303`,`0`],e:`h = 0 du choc w₁ : (σ₁, σ₁₂/σ₁) = (0.0964, 0.0043).`},
{t:'Sortie R',q:`Clique sur la ligne qui permet de décider la causalité.`,out:R_GRANGER,ok:['F-Test'],e:`F = 29.845, p-value ≈ 0 &lt; 5 % ⇒ rejet : d_lrigs cause d_lP.`},
{t:'Sortie R',q:`Johansen : clique sur la ligne à lire en premier.`,out:R_JOH,ok:['r = 0'],e:`On part de r = 0 (ligne du bas). 58.12 &gt; 17.95 : rejet, puis on monte.`},
{t:'Sortie R',q:`Johansen ci-dessous : rang de cointégration ?`,out:R_JOH,o:[`r = 1 ⇒ VECM`,`r = 0 ⇒ pas de cointégration`,`r = 2 ⇒ séries stationnaires`,`On ne peut pas conclure`],e:`r = 0 rejeté (58.12 &gt; 17.95), r ≤ 1 non rejeté (5.75 &lt; 8.18). Cas 2022.`},

/* ======== Validation ARMA ======== */
{t:'Seuil',q:`Significativité d'un coefficient d'ARMA : seuil de |t| ?`,o:[`1.96`,`1.64`,`2.89`,`3.84`],e:`Loi normale asymptotique, bilatéral 5 %.`},
{t:'Formule',q:`Ljung-Box sur les résidus d'un ARMA(p,q) avec k retards : loi ?`,o:[`χ²(k − p − q)`,`χ²(k)`,`χ²(p + q)`,`F(k, T)`],e:`On perd p + q degrés de liberté. Sur une série brute : χ²(k).`},
{t:'Seuil',q:`ARMA(1,1), Ljung-Box à 10 retards : seuil 5 % ?`,o:[`15.507 (χ²(8))`,`18.307 (χ²(10))`,`16.919 (χ²(9))`,`5.991 (χ²(2))`],e:`10 − 1 − 1 = 8. Cas 2025.`},
{t:'Seuil',q:`AR(1), Ljung-Box à 10 retards : seuil 5 % ?`,o:[`16.919 (χ²(9))`,`18.307 (χ²(10))`,`15.507 (χ²(8))`,`3.841 (χ²(1))`],e:`10 − 1 = 9. Cas 2023.`},
{t:'Stratégie',q:`H<sub>0</sub> du Ljung-Box ?`,o:[`ρ(1) = … = ρ(k) = 0`,`Les résidus sont normaux`,`Homoscédasticité`,`Racine unitaire`],e:`Absence d'autocorrélation jusqu'au retard k.`},
{t:'Stratégie',q:`Ljung-Box rejette sur les résidus. Que faire ?`,o:[`Ajouter un ordre AR ou MA`,`Rien, on garde le modèle`,`Passer à un GARCH`,`Différencier la série`],e:`Les résidus doivent être un bruit blanc : c'est le test à valider en priorité.`},
{t:'Formule',q:`Test ARCH(q) : statistique et loi ?`,o:[`T·R² → χ²(q)`,`Q* → χ²(k − p − q)`,`F → F(q, T)`,`JB → χ²(2)`],e:`Régression de ε̂²<sub>t</sub> sur ses q retards.`},
{t:'Formule',q:`Jarque-Bera : loi et seuil 5 % ?`,o:[`χ²(2), 5.99`,`χ²(1), 3.84`,`N(0,1), 1.96`,`χ²(3), 7.81`],e:`Deux contraintes : asymétrie S = 0 et kurtosis K = 3.`},
{t:'Réflexe',q:`Hiérarchie : l'absence d'autocorrélation est indispensable, la normalité ne l'est pas.`,tf:true,e:`Non-normalité : on garde le modèle. Autocorrélation : on le change.`},
{t:'Réflexe',q:`Une autocorrélation est significative si elle sort de ±1.96/√T.`,tf:true,e:`Bornes en pointillés sur l'ACF de R.`},
{t:'Identification',q:`ACF qui décroît, PACF nulle après le retard 2. Modèle ?`,o:[`AR(2)`,`MA(2)`,`ARMA(2,2)`,`Marche aléatoire`],e:`AR(p) : la PACF coupe après p.`},
{t:'Identification',q:`ACF nulle après le retard 1, PACF qui décroît. Modèle ?`,o:[`MA(1)`,`AR(1)`,`ARMA(1,1)`,`Bruit blanc`],e:`MA(q) : l'ACF coupe après q.`},
{t:'Identification',q:`ACF ≈ 1 qui décroît très lentement, PACF(1) ≈ 1. Diagnostic ?`,o:[`Non stationnaire (DS) : différencier`,`AR(1) stationnaire`,`MA(∞)`,`Bruit blanc`],e:`Lecture graphique notée 0.5 pt en 2023.`},
{t:'Identification',q:`AIC ou BIC : lequel choisit le modèle le plus parcimonieux ?`,o:[`BIC`,`AIC`,`Les deux pareil`,`Ni l'un ni l'autre`],e:`p̂(BIC) ≤ p̂(HQ) ≤ p̂(AIC) : AIC surestime l'ordre.`},
{t:'Réflexe',q:`Pour justifier un ARMA : série stationnaire ET au moins une autocorrélation significative.`,tf:true,e:`Sans autocorrélation, il n'y a rien à modéliser (question 2023, 0.5 pt).`},

/* ======== VAR ======== */
{t:'VAR',q:`Matrice A du VAR : la ligne i correspond à…`,o:[`l'équation de la variable i`,`le retard i`,`la variable i comme régresseur`,`le choc i`],e:`Chaque bloc « Estimation results for equation » donne une ligne de A.`},
{t:'VAR',q:`« x₂ ne cause pas x₁ » au sens de Granger : H<sub>0</sub> ?`,o:[`Les coefficients de x₂ retardé dans l'équation de x₁ sont nuls`,`Les coefficients de x₁ retardé dans l'équation de x₂ sont nuls`,`σ₁₂ = 0`,`Tous les coefficients sont nuls`],e:`H<sub>0</sub> : a<sub>12</sub><sup>1</sup> = … = a<sub>12</sub><sup>p</sup> = 0.`},
{t:'Seuil',q:`Granger dans un VAR(1) : seuil 5 % de F(1, ∞) ?`,o:[`3.84`,`3.00`,`1.96`,`2.60`],e:`F(1, ∞) = χ²(1) = 1.96².`},
{t:'Seuil',q:`Granger dans un VAR(2), F(2, 360) : seuil 5 % ?`,o:[`≈ 3.00`,`2.60`,`3.84`,`5.99`],e:`Erreur du corrigé 2025 : 2.60 est le seuil de F(3, ∞).`},
{t:'VAR',q:`Granger : p-value = 0.00015. Décision ?`,o:[`Rejet de H<sub>0</sub> : il y a causalité`,`Non-rejet de H<sub>0</sub>`,`On ne peut pas conclure`,`Rejet de la causalité`],e:`p &lt; 5 % ⇒ rejet. Le corrigé 2025 écrit « ne rejette pas » par erreur.`},
{t:'VAR',q:`Causalité dans les deux sens. Comment l'appelle-t-on ?`,o:[`Effet feedback`,`Cointégration`,`Exogénéité`,`Effet ARCH`],e:`Les deux tests de Granger rejettent.`},
{t:'VAR',q:`Avec un seul retard, la statistique F de Granger vaut…`,o:[`t² du coefficient croisé`,`t du coefficient croisé`,`R² de l'équation`,`le t de la constante`],e:`Une seule contrainte : F = t².`},
{t:'Cholesky',q:`Sur le graphe des IRF, x₁ ne réagit pas à h = 0 au choc sur x₂. Donc…`,o:[`x₁ est placée en premier`,`x₂ est placée en premier`,`les chocs sont non corrélés`,`le VAR est non stationnaire`],e:`La variable en 1<sup>er</sup> ne réagit qu'à son propre choc à h = 0.`},
{t:'Cholesky',q:`Choc structurel w₂ = ?`,o:[`e₂ − (σ₁₂/σ₁²) e₁`,`e₂ − (σ₁₂/σ₂²) e₁`,`e₂ − σ₁₂ e₁`,`e₂ / σ₂`],e:`On retire de e₂ sa projection sur e₁.`},
{t:'Cholesky',q:`V(w₂) = ?`,o:[`σ₂² − σ₁₂²/σ₁²`,`σ₂² − σ₁₂`,`σ₂²`,`σ₂² − σ₁₂²/σ₂²`],e:`= σ₂²(1 − ρ₁₂²).`},
{t:'Cholesky',q:`w₁ = ?`,o:[`e₁`,`e₁ − (σ₁₂/σ₂²) e₂`,`e₁/σ₁`,`e₁ + e₂`],e:`La 1<sup>re</sup> variable garde son innovation.`},
{t:'IRF',q:`Choc d'un écart-type sur w₁ : réponse à h = 0 ?`,o:[`(σ₁, σ₁₂/σ₁)`,`(1, 0)`,`(σ₁, 0)`,`(σ₁², σ₁₂)`],e:`dx₁ = σ₁ et dx₂ = (σ₁₂/σ₁²)·σ₁.`},
{t:'IRF',q:`Choc d'un écart-type sur w₂ : réponse à h = 0 ?`,o:[`(0, √V(w₂))`,`(0, σ₂)`,`(σ₁₂/σ₂, σ₂)`,`(0, 1)`],e:`x₁ ne réagit pas à h = 0 (Cholesky).`},
{t:'IRF',q:`VAR(1) : réponse à h = 1 ?`,o:[`A₁ × (réponse h = 0)`,`(réponse h = 0)²`,`A₁ + (réponse h = 0)`,`0`],e:`dX<sub>t+1</sub> = A₁ dX<sub>t</sub>.`},
{t:'IRF',q:`VAR(2) : réponse à h = 2 ?`,o:[`A₁ h₁ + A₂ h₀`,`A₁ h₁`,`A₂ h₀`,`A₁² h₀`],e:`Deux retards : les deux matrices interviennent.`},
{t:'IRF',q:`Les IRF convergent vers 0. Cela montre…`,o:[`que le VAR est stationnaire : chocs transitoires`,`qu'il n'y a pas de causalité`,`qu'il y a cointégration`,`que les chocs sont permanents`],e:`À commenter avec le signe et la durée de chaque réponse.`},
{t:'IRF',q:`Une réponse est significative si…`,o:[`l'intervalle de confiance n'inclut pas 0`,`elle est positive`,`elle dépasse 1.96`,`elle dure plus de 5 périodes`],e:`Bandes en pointillés sur le graphe des IRF.`},
{t:'IRF',q:`Projections locales vs VAR(1) : à h = 0 et h = 1, les IRF sont…`,o:[`identiques`,`toujours différentes`,`nulles`,`de signe opposé`],e:`Même choc à h = 0 ; à h = 1, B<sub>1</sub><sup>1</sup> = A. Les écarts apparaissent à partir de h = 2.`},
{t:'VAR',q:`Décomposition de la variance à h = 1 : la variable placée en 1<sup>er</sup> doit à son propre choc…`,o:[`100 %`,`50 %`,`0 %`,`ça dépend de σ₁₂`],e:`À h = 1, seule w₁ l'affecte.`},
{t:'VAR',q:`Comment estimer un VAR ?`,o:[`MCO équation par équation`,`Maximum de vraisemblance obligatoire`,`Johansen`,`Doubles moindres carrés`],e:`Mêmes régresseurs dans chaque équation : MCO efficace.`},

/* ======== Cointégration ======== */
{t:'Cointégration',q:`Pré-requis du test de Johansen ?`,o:[`Toutes les séries en niveau sont I(1)`,`Les séries sont stationnaires`,`Les résidus sont normaux`,`Granger rejette`],e:`Sinon le test n'est pas pertinent (question 2022).`},
{t:'Cointégration',q:`Johansen : on teste en partant de…`,o:[`r = 0, et on s'arrête au premier non-rejet`,`r = n − 1, en descendant`,`r = 1`,`n'importe quelle ligne`],e:`Démarche ascendante.`},
{t:'Cointégration',q:`Trace pour r = 0 : 10.87 &lt; seuil 19.96. Conclusion ?`,o:[`Pas de cointégration : VAR en différences`,`r = 1 : VECM`,`Séries stationnaires`,`Il faut lire la ligne r ≤ 1`],e:`Cas 2025.`},
{t:'Cointégration',q:`0 &lt; r &lt; n. Quel modèle ?`,o:[`VECM`,`VAR en niveau`,`VAR en différences`,`ARMA`],e:`r relations de long terme : modèle à correction d'erreur.`},
{t:'Cointégration',q:`r = n (rang plein). Cela signifie…`,o:[`les séries sont stationnaires : VAR en niveau`,`pas de cointégration`,`un VECM`,`une erreur de calcul`],e:`Si les séries sont I(1), r ≤ n − 1.`},
{t:'Cointégration',q:`Dans un ECM, la force de rappel doit être…`,o:[`négative et significative`,`positive`,`égale à 1`,`non significative`],e:`Elle ramène vers l'équilibre de long terme.`},

/* ======== Pièges de copie ======== */
{t:'Réflexe',q:`Au partiel, pour chaque test : H<sub>0</sub>/H<sub>1</sub>, statistique, loi et seuil, décision, conclusion.`,tf:true,e:`Le barème note chacun de ces éléments.`},
{t:'Réflexe',q:`L'ADF se décide en comparant |t<sub>ADF</sub>| à 1.96.`,tf:false,e:`Table de DF, unilatéral à gauche : rejet si t<sub>ADF</sub> &lt; seuil négatif.`},
{t:'Réflexe',q:`Un non-rejet du KPSS confirme la stationnarité.`,tf:true,e:`H<sub>0</sub> = stationnarité.`},
{t:'Réflexe',q:`Le Ljung-Box sur résidus d'un ARMA(1,1) à 10 retards se compare à χ²(10).`,tf:false,e:`χ²(8) : 15.507.`},
{t:'Réflexe',q:`Dans R, arima écrit la partie MA avec un signe +.`,tf:true,e:`x<sub>t</sub> = φx<sub>t−1</sub> + ε<sub>t</sub> + θε<sub>t−1</sub> : reprends le signe affiché.`},
{t:'Réflexe',q:`Variance d'erreur de prévision à h = 1 : σ².`,tf:true,e:`h = 2 : σ²(1 + ψ₁²), avec ψ₁ = φ pour un AR(1), φ + θ pour un ARMA(1,1).`}
];

/* Générateurs de décisions réflexe : la statistique et le seuil sont donnés, il faut juste trancher vite. */
ECO.reflexGen = [
  (R)=>{ const m=R.pick([3,2,1]), cv={3:-3.45,2:-2.89,1:-1.95}[m], t=+(cv+R.pick([-1,1])*R.rnd(0.2,1.5)).toFixed(3);
    return {t:'Décision',q:`ADF modèle [${m}] : t<sub>ADF</sub> = ${t}, seuil 5 % = ${cv}.`,o2:['Rejet de la RU','Non-rejet de la RU'],c:t<cv?0:1,e:`Rejet si t<sub>ADF</sub> &lt; seuil. ${t} ${t<cv?'&lt;':'&gt;'} ${cv} ⇒ ${t<cv?'stationnaire':'racine unitaire'}.`}; },
  (R)=>{ const tau=Math.random()<0.4, cv=tau?0.146:0.463, s=+(cv*R.rnd(0.2,2.5)).toFixed(4);
    return {t:'Décision',q:`KPSS (${tau?'tau':'mu'}) : LM = ${s}, seuil 5 % = ${cv}.`,o2:['Stationnaire','Non stationnaire'],c:s<cv?0:1,e:`H<sub>0</sub> = stationnarité, rejet si LM &gt; seuil.`}; },
  (R)=>{ const d=R.pick([[8,15.507],[9,16.919],[10,18.307],[12,21.026]]), Q=+(d[1]*R.rnd(0.3,1.7)).toFixed(3);
    return {t:'Décision',q:`Ljung-Box : Q* = ${Q}, χ²(${d[0]}) à 5 % = ${d[1]}.`,o2:['Résidus non autocorrélés','Résidus autocorrélés'],c:Q<d[1]?0:1,e:`Rejet de l'absence d'autocorrélation si Q* &gt; seuil.`}; },
  (R)=>{ const p=R.pick([0.00015,0.0021,0.031,0.048,0.067,0.12,0.43,0.81]);
    return {t:'Décision',q:`Granger « x₂ ne cause pas x₁ » : p-value = ${p}.`,o2:['x₂ cause x₁','x₂ ne cause pas x₁'],c:p<0.05?0:1,e:`p ${p<0.05?'&lt;':'&gt;'} 0.05 ⇒ ${p<0.05?'rejet de H<sub>0</sub>':'non-rejet'}.`}; },
  (R)=>{ const t=+(R.pick([-1,1])*R.rnd(0.3,6)).toFixed(3);
    return {t:'Décision',q:`Coefficient d'un ARMA : t = ${t}.`,o2:['Significatif','Non significatif'],c:Math.abs(t)>1.96?0:1,e:`|t| ${Math.abs(t)>1.96?'&gt;':'&lt;'} 1.96.`}; },
  (R)=>{ const m=R.pick([[3,3.14,'tendance b','t<sub>b</sub>'],[2,2.86,'constante c','t<sub>c</sub>']]), t=+(R.pick([-1,1])*R.rnd(1.2,4.5)).toFixed(3);
    return {t:'Décision',q:`ADF modèle [${m[0]}], RU non rejetée : ${m[3]} = ${t} pour la ${m[2]}.`,o2:['Significative','Non significative'],c:Math.abs(t)>m[1]?0:1,e:`RU non rejetée ⇒ table DF : seuil ${m[1]}, pas 1.96. |${t}| ${Math.abs(t)>m[1]?'&gt;':'&lt;'} ${m[1]}.`}; },
  (R)=>{ const tr=+R.rnd(4,40).toFixed(2), cv=R.pick([15.49,17.95,19.96]);
    return {t:'Décision',q:`Johansen, ligne r = 0 : trace = ${tr}, seuil 5 % = ${cv}.`,o2:['Rejet : au moins une relation, on monte à r ≤ 1','Non-rejet : r = 0, pas de cointégration'],c:tr>cv?0:1,e:`Rejet si la statistique dépasse le seuil.`}; },
  (R)=>{ const S=R.pick([[3.84,1],[5.99,2],[7.81,3]]), x=+(S[0]*R.rnd(0.2,4)).toFixed(2);
    return {t:'Décision',q:`ARCH(${S[1]}) : T·R² = ${x}, χ²(${S[1]}) à 5 % = ${S[0]}.`,o2:['Effet ARCH','Pas d\'effet ARCH'],c:x>S[0]?0:1,e:`Rejet de l'homoscédasticité si LM &gt; seuil${x>S[0]?' : GARCH(1,1)':''}.`}; }
];
