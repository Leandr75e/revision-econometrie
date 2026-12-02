/* Annales : énoncés, sorties et corrigés. Les corrigés 2023 et 2025 reprennent les corrigés officiels (erreurs signalées) ; 2022 est rédigé et vérifié. */
window.ECO = window.ECO || {};
ECO.annales = [
{
id:`e25`, tab:`Déc. 2025`, title:`Prix du pétrole et nombre de forages aux États-Unis`,
meta:`Mardi 16 décembre 2025 · 2 h · arrondir à 4 décimales · corrigé officiel`,
parts:[
{h:`I. Exercice (5 pts)`, intro:`Soit le processus ARMA(1,1) : x<sub>t</sub> = 0.16 + 0.6x<sub>t−1</sub> + ε<sub>t</sub> − 0.8ε<sub>t−1</sub>, ε<sub>t</sub> ~ NID(0, σ² = 1).`, items:[
{n:`1`,pts:`0.5`,q:`Vérifiez les conditions de stationnarité et d'inversibilité.`,sol:`<p>(1 − 0.6L)x<sub>t</sub> = 0.16 + (1 − 0.8L)ε<sub>t</sub>, soit A(L)x<sub>t</sub> = 0.16 + B(L)ε<sub>t</sub>.</p><p>Racine de A : 1/0.6 = 1.6667 &gt; 1 ⇒ stationnaire. Racine de B : 1/0.8 = 1.25 &gt; 1 ⇒ inversible.</p>`},
{n:`2`,pts:`0.5`,q:`Calculez E(x<sub>t</sub>).`,sol:`<p>x<sub>t</sub> stationnaire ⇒ E(x<sub>t</sub>) = m constante. m = 0.16 + 0.6m ⇒ m = 0.16/0.4 = <b>0.4</b>. Processus centré : x<sub>t</sub> = 0.6x<sub>t−1</sub> + ε<sub>t</sub> − 0.8ε<sub>t−1</sub>.</p>`},
{n:`3`,pts:`4`,q:`Calculez V(x<sub>t</sub>) et les autocorrélations ρ(1), ρ(2), ρ(3).`,sol:`<p>Remarque : E(x<sub>t</sub>ε<sub>t−1</sub>) = 0.6σ² − 0.8σ² = −0.2σ².</p>
<p>γ(0) = E[x<sub>t</sub>(0.6x<sub>t−1</sub> + ε<sub>t</sub> − 0.8ε<sub>t−1</sub>)] = 0.6γ(1) + σ² − 0.8×(−0.2)σ² = 0.6γ(1) + 1.16σ²</p>
<p>γ(1) = E[(0.6x<sub>t−1</sub> + ε<sub>t</sub> − 0.8ε<sub>t−1</sub>)x<sub>t−1</sub>] = 0.6γ(0) − 0.8σ²</p>
<p>D'où γ(1)(1 − 0.36) = 0.6×1.16 − 0.8 = −0.104 ⇒ <b>γ(1) = −0.1625</b> et <b>γ(0) = V(x<sub>t</sub>) = 1.0625</b>.</p>
<p>γ(2) = 0.6γ(1) = −0.0975 ; γ(3) = 0.6γ(2) = −0.0585.</p>
<p><b>ρ(1) = −0.1529, ρ(2) = −0.0918, ρ(3) = −0.0551.</b></p>
<p class="small muted">Barème : 1 pt pour l'équation de γ(0) en fonction de γ(1) + 0.5 la valeur ; 0.5 + 0.5 pour γ(1) ; 0.5 + 0.5 pour ρ(2) ; 0.5 pour ρ(3).</p>`}
]},
{h:`II.1 Caractérisation du nombre de forages lrigs (3.5 pts)`, intro:`Données mensuelles 2010-01 à 2025-08, 187 observations. lrigs = log du nombre de forages.`, img:[`img/e25_series.jpg`,`Figure 1 : prix du pétrole et nombre de forages (en log)`], items:[
{n:`1`,pts:`2.5`,q:`Appliquez la stratégie de test séquentielle à lrigs<sub>t</sub> (hypothèses, statistique, seuil, conclusion pour chaque test ; α = 5 %).`,out:`Test regression trend
              Estimate   Std. Error  t value
(Intercept)   1.556e-01  5.967e-02    2.609
z.lag.1      -2.071e-02  7.840e-03   -2.642
tt           -1.648e-04  7.851e-05   -2.099
z.diff.lag1   1.205e+00  7.356e-02   16.380
z.diff.lag2  -6.847e-01  1.139e-01   -6.012
z.diff.lag3   3.782e-01  1.132e-01    3.342
z.diff.lag4  -1.299e-01  7.459e-02   -1.741

Test regression drift
              Estimate   Std. Error  t value
(Intercept)   0.051645   0.033550    1.539
z.lag.1      -0.007786   0.004898   -1.590
z.diff.lag1   1.219768   0.073930   16.499
z.diff.lag2  -0.707544   0.114465   -6.181
z.diff.lag3   0.387176   0.114191    3.391
z.diff.lag4  -0.154728   0.074353   -2.081

Test regression none
              Estimate    Std. Error  t value
z.lag.1      -0.0002692   0.0003792   -0.710
z.diff.lag1   1.2280885   0.0740174   16.592
z.diff.lag2  -0.7213521   0.1145533   -6.297
z.diff.lag3   0.3939094   0.1145476    3.439
z.diff.lag4  -0.1720573   0.0737798   -2.332`,sol:`<p>ADF avec 4 retards. <b>Modèle [3]</b> : H<sub>0</sub> ρ = 0 contre H<sub>1</sub> ρ &lt; 0. t<sub>ADF</sub> = −2.642 &gt; −3.45 (T=100) / −3.43 (T=250) : non-rejet de la racine unitaire. Tendance : H<sub>0</sub> b = 0 contre b ≠ 0, t<sub>b</sub> = −2.099, seuil DF 3.14 (RU non rejetée) : |t<sub>b</sub>| &lt; 3.14, b non significative → modèle [2].</p>
<p><b>Modèle [2]</b> : t<sub>ADF</sub> = −1.590 &gt; −2.89 : non-rejet. Constante : t<sub>c</sub> = 1.539 &lt; 2.86 : non significative → modèle [1].</p>
<p><b>Modèle [1]</b> : t<sub>ADF</sub> = −0.710 &gt; −1.95 : non-rejet. <b>lrigs est un processus DS sans dérive.</b></p>`},
{n:`2`,pts:`1`,q:`Test KPSS avec constante sur d_lrigs = lrigs<sub>t</sub> − lrigs<sub>t−1</sub>. Hypothèses, statistique, seuil à 5 %, conclusion. Que déduire sur lrigs ?`,out:`#######################
# KPSS Unit Root Test #
#######################
Test is of type: mu with 4 lags.
Value of test-statistic is: 0.0683
Critical value for a significance level of:
                10pct  5pct 2.5pct  1pct
critical values 0.347 0.463  0.574 0.739`,sol:`<p>H<sub>0</sub> : d_lrigs stationnaire (autour d'une constante) ; H<sub>1</sub> : non stationnaire. LM = 0.0683 &lt; 0.463 : on ne rejette pas H<sub>0</sub>. Une différenciation suffit : <b>lrigs ~ I(1)</b>, ce qui confirme l'ADF.</p>`}
]},
{h:`II.2 Modélisation de d_lrigs (5 pts)`, intro:`Estimation sur t = 1, …, 182 (4 dernières observations exclues). L'ARMA(1,1) minimise l'AIC ; la constante n'est pas significative.`, items:[
{n:`3`,pts:`0.5`,q:`Vérifiez la significativité des coefficients (α = 5 %).`,out:`Series: head(df_d$d_lrigs, -4)
ARIMA(1,0,1) with zero mean

Coefficients:
         ar1     ma1
      0.6409  0.5675
s.e.  0.0624  0.0624

sigma^2 = 0.00122:  log likelihood = 352.5
AIC=-699.01   AICc=-698.87   BIC=-689.39`,sol:`<p>t(ar1) = 0.6409/0.0624 = 10.27 ; t(ma1) = 0.5675/0.0624 = 9.09. Les deux sont &gt; 1.96 : significatifs à 5 %.</p><p>Racines : AR 1/0.6409 = 1.56 &gt; 1 (stationnaire) ; MA |−1/0.5675| = 1.76 &gt; 1 (inversible). Sur le graphe R, les inverses des racines sont dans le cercle unité.</p>`},
{n:`4`,pts:`1`,q:`Ljung-Box jusqu'à l'ordre 10 : Q*(10) = 3.3811. Hypothèses, loi, seuil à 5 %, conclusion.`,sol:`<p>H<sub>0</sub> : ρ(1) = … = ρ(10) = 0 (résidus) ; H<sub>1</sub> : ∃ i ≤ 10, ρ(i) ≠ 0. Sous H<sub>0</sub>, Q*(10) → χ²(10 − 1 − 1) = χ²(8). Seuil 5 % : 15.507. 3.3811 &lt; 15.507 : on ne rejette pas l'absence d'autocorrélation.</p>`},
{n:`5`,pts:`1`,q:`Prévisions de d_lrigs pour t = 183 à 186, sachant : t = 181 : d_lrigs = 0.0136, ê = 0.0334 ; t = 182 : d_lrigs = 0.0034, ê = −0.0243.`,sol:`<p>x<sub>t</sub> = 0.6409x<sub>t−1</sub> + e<sub>t</sub> + 0.5675e<sub>t−1</sub>.</p>
<p>x̂<sub>183</sub> = 0.6409×0.0034 + 0.5675×(−0.0243) = <b>−0.0116</b></p>
<p>x̂<sub>184</sub> = 0.6409×(−0.0116) = <b>−0.0074</b> ; x̂<sub>185</sub> = 0.6409×(−0.0074) = <b>−0.0047</b> ; x̂<sub>186</sub> = 0.6409×(−0.0047) = <b>−0.0030</b></p>
<p class="small muted">Sans arrondi intermédiaire : −0.0048 et −0.0031, également acceptés.</p>`},
{n:`6`,pts:`2.5`,q:`Valeurs observées : 183 : −0.0101 ; 184 : −0.0224 ; 185 : −0.0337 ; 186 : −0.0237. (a) Erreurs de prévision et MAE de l'ARMA. (b) Erreurs et MAE de la prévision naïve « valeur observée en t pour t+1 ». (c) Comparez.`,sol:`<p>(a) e<sub>183</sub> = −0.0101 + 0.0116 = 0.0015 ; e<sub>184</sub> = −0.0150 ; e<sub>185</sub> = −0.0290 ; e<sub>186</sub> = −0.0207. <b>MAE = 0.0165</b>.</p>
<p>(b) e<sub>183</sub> = −0.0101 − 0.0034 = −0.0135 ; e<sub>184</sub> = −0.0224 + 0.0101 = −0.0123 ; e<sub>185</sub> = −0.0113 ; e<sub>186</sub> = −0.0237 + 0.0337 = 0.0100. <b>MAE = 0.0118</b>.</p>
<p>(c) La prévision naïve a une MAE plus faible : sur ces quatre mois, l'ARMA prévoit moins bien.</p>`},
{n:`7`,pts:`0.5`,q:`Jarque-Bera rejette la normalité des résidus. L'intervalle [x̂ ± 1.96σ̂<sub>e</sub><sup>h</sup>] est-il pertinent ?`,sol:`<p>JB : H<sub>0</sub> S = 0 et K = 3, JB → χ²(2), seuil 5.99 ; ici JB = 3873.8 : rejet. La formule suppose des erreurs gaussiennes : elle n'est pas pertinente, les bornes sont trop étroites par rapport à la vraie loi (queues épaisses).</p>`}
]},
{h:`II.3 VAR : prix du pétrole et forages (6 pts)`, intro:`X<sub>t</sub> = (d_lP<sub>t</sub>, d_lrigs<sub>t</sub>)', VAR(2) sans constante.`, items:[
{n:`8`,pts:`1`,q:`Tests de causalité de Granger : hypothèses, seuil à 5 %, conclusions. Que dire des relations entre les deux variables ?`,out:`Granger causality H0: d_lP do not Granger-cause d_lrigs
F-Test = 73.732, df1 = 2, df2 = 360, p-value < 2.2e-16

Granger causality H0: d_lrigs do not Granger-cause d_lP
F-Test = 9.0472, df1 = 2, df2 = 360, p-value = 0.0001467`,sol:`<p>d_lP → d_lrigs : H<sub>0</sub> : a<sub>21</sub><sup>1</sup> = a<sub>21</sub><sup>2</sup> = 0 ; H<sub>1</sub> : ∃ i, a<sub>21</sub><sup>i</sup> ≠ 0. F → F(2, 360), seuil ≈ 3.00. F = 73.732 &gt; 3.00 : rejet, le prix cause les forages.</p>
<p>d_lrigs → d_lP : H<sub>0</sub> : a<sub>12</sub><sup>1</sup> = a<sub>12</sub><sup>2</sup> = 0. F = 9.0472 &gt; 3.00, p-value = 0.00015 &lt; 5 % : rejet, les forages causent le prix.</p>
<p><b>Effet feedback</b> : chaque variable cause l'autre.</p>
<p class="note">Le corrigé officiel donne un seuil de 2.60 (c'est F(3, ∞)) et écrit « on ne rejette pas H<sub>0</sub> » sur la seconde p-value : deux coquilles. Conclusion identique.</p>`},
{n:`9`,pts:`3`,q:`(a) Ordre de Cholesky retenu ? (b) Commentez les IRF. (c) Chocs structurels w<sub>1t</sub>, w<sub>2t</sub>. (d) IRF à h = 0 et h = 1 pour des chocs d'un écart-type.`,img:[`img/e25_irf.jpg`,`Figure 8 : IRF orthogonalisées, IC bootstrap à 95 %`],out:`Estimation results for equation d_lP:
            Estimate Std. Error t value Pr(>|t|)
d_lP.l1      0.31686    0.07118   4.451 1.49e-05 ***
d_lrigs.l1  -1.09898    0.26079  -4.214 3.96e-05 ***
d_lP.l2      0.03133    0.09565   0.328 0.743617
d_lrigs.l2   0.85882    0.24731   3.473 0.000645 ***

Estimation results for equation d_lrigs:
            Estimate Std. Error t value Pr(>|t|)
d_lP.l1      0.23159    0.01959  11.819  < 2e-16 ***
d_lrigs.l1   0.91973    0.07179  12.812  < 2e-16 ***
d_lP.l2      0.03648    0.02633   1.385    0.168
d_lrigs.l2  -0.13810    0.06808  -2.029    0.044 *

Covariance matrix of residuals:
            d_lP   d_lrigs
d_lP    0.009303 0.0004120
d_lrigs 0.000412 0.0007038`,sol:`<p>(a) La réponse de d_lP à un choc sur d_lrigs est nulle à h = 0 (panneau c), alors que d_lrigs réagit immédiatement au choc sur d_lP : <b>d_lP en premier</b>. Justification économique : une hausse du prix rend rentables de nouveaux puits. Granger ne tranche pas (feedback).</p>
<p>(b) Les IRF convergent vers 0 : variables stationnaires. Un choc positif sur le prix augmente le nombre de forages pendant plusieurs mois (significatif). Un choc sur les forages fait baisser le prix (hausse de l'offre), effet significatif à h = 1.</p>
<p>(c) w<sub>1t</sub> = e<sub>1t</sub> ; w<sub>2t</sub> = e<sub>2t</sub> − (σ<sub>12</sub>/σ<sub>1</sub>²)e<sub>1t</sub> = e<sub>2t</sub> − (0.000412/0.009303)e<sub>1t</sub> = <b>e<sub>2t</sub> − 0.0443e<sub>1t</sub></b> (le corrigé arrondit à 0.0430). Donc e<sub>2t</sub> = w<sub>2t</sub> + 0.0443w<sub>1t</sub>.</p>
<p>(d) <b>Choc sur d_lP</b> : V(w<sub>1</sub>) = 0.009303 = (0.0964)². h = 0 : (0.0964, 0.0443×0.0964 = 0.0043). h = 1 : A<sub>1</sub>·(0.0964, 0.0043)' = (0.3169×0.0964 − 1.0990×0.0043 ; 0.2316×0.0964 + 0.9197×0.0043) = <b>(0.0259, 0.0263)</b>.</p>
<p><b>Choc sur d_lrigs</b> : V(w<sub>2</sub>) = 0.0007038 − 0.000412²/0.009303 = 0.000686 = (0.0262)². h = 0 : (0, 0.0262). h = 1 : A<sub>1</sub>·(0, 0.0262)' = <b>(−0.0288, 0.0241)</b>.</p>
<p class="small muted">Seul A<sub>1</sub> sert à h = 1, même dans un VAR(2) : A<sub>2</sub> multiplie dX<sub>t−1</sub> = 0.</p>`},
{n:`10`,pts:`1`,q:`Test de cointégration de Johansen (trace) entre l_P et l_rigs. Procédez au test ; faut-il un VECM ?`,out:`Test type: trace statistic, without linear trend and constant in cointegration
Eigenvalues (lambda):
[1] 3.296642e-02 2.521520e-02 -1.387779e-17

          test 10pct  5pct  1pct
r <= 1 |  4.70  7.52  9.24 12.97
r = 0  | 10.87 17.85 19.96 24.60`,sol:`<p>Étape 1 : H<sub>0</sub> : r ≤ 0 contre H<sub>1</sub> : r &gt; 0. Trace = 10.87 &lt; 19.96 : on ne rejette pas H<sub>0</sub>. On s'arrête : <b>aucune relation de cointégration</b>, pas de VECM. Le VAR sur les séries différenciées est approprié.</p>`}
]}
]},
{
id:`e23`, tab:`Déc. 2023`, title:`News climatiques et énergies renouvelables`,
meta:`Décembre 2023 (l'en-tête du sujet porte « lundi 18 décembre 2022 ») · 2 h · arrondir à 3 décimales · corrigé officiel`,
parts:[
{h:`I. Exercice (5 pts)`, intro:`Soit le MA(2) : x<sub>t</sub> = 1 + ε<sub>t</sub> − 0.8ε<sub>t−1</sub> + 0.15ε<sub>t−2</sub>, ε<sub>t</sub> ~ NID(0, σ² = 1).`, items:[
{n:`1`,pts:`0.5`,q:`Vérifiez les conditions de stationnarité et d'inversibilité.`,sol:`<p>x<sub>t</sub> = 1 + (1 − 0.8L + 0.15L²)ε<sub>t</sub>. MA(2) : stationnaire par construction.</p><p>Racines de B : Δ = 0.64 − 0.6 = 0.04 = 0.2² ; z = (0.8 ± 0.2)/0.3 → 3.33 et 2. Les deux &gt; 1 : inversible.</p>`},
{n:`2`,pts:`0.5`,q:`Calculez E(x<sub>t</sub>).`,sol:`<p>E(x<sub>t</sub>) = 1 + 0 = <b>1</b>.</p>`},
{n:`3`,pts:`2.5`,q:`Calculez V(x<sub>t</sub>) et les trois premières autocorrélations.`,sol:`<p>γ(0) = σ²(1 + 0.64 + 0.0225) = <b>1.6625</b></p><p>γ(1) = E[(ε<sub>t</sub> − 0.8ε<sub>t−1</sub> + 0.15ε<sub>t−2</sub>)(ε<sub>t−1</sub> − 0.8ε<sub>t−2</sub> + 0.15ε<sub>t−3</sub>)] = σ²(−0.8 − 0.8×0.15) = <b>−0.92</b></p><p>γ(2) = 0.15σ² = <b>0.15</b> ; γ(3) = <b>0</b>.</p><p><b>ρ(1) = −0.553, ρ(2) = 0.090, ρ(3) = 0.</b></p><p class="small muted">Barème : 0.5 par autocovariance, 0.5 pour les corrélations (0 si une seule fausse).</p>`},
{n:`4`,pts:`1.5`,q:`On donne : t = 1..4, x = 7.016, 4.701, 3.283, 4.980 et ε = −2.270, −0.570, 0.507, 0.652. Prévisions pour t = 5, 6, 7.`,sol:`<p>x̂<sub>5</sub> = 1 − 0.8ε<sub>4</sub> + 0.15ε<sub>3</sub> = 1 − 0.8×0.652 + 0.15×0.507 = <b>0.554</b></p><p>x̂<sub>6</sub> = 1 + 0.15ε<sub>4</sub> = 1 + 0.15×0.652 = <b>1.098</b></p><p>x̂<sub>7</sub> = <b>1</b> (au-delà de q = 2, la prévision est la moyenne).</p>`}
]},
{h:`II.1 Indice des énergies renouvelables (4.5 pts)`, intro:`l_wre = log de l'indice RENIXX, données mensuelles 2003-01 à 2022-08, 236 observations.`, img:[`img/e23_acf_lwre.jpg`,`Figure 1 : ACF et PACF de l_wre`], items:[
{n:`1`,pts:`0.5`,q:`Au vu du graphique et des autocorrélogrammes, quelle hypothèse faire sur la nature de l_wre ?`,sol:`<p>Évolution erratique, autocorrélations élevées et très persistantes, PACF ≈ 1 au retard 1 puis nulle : la série ressemble à un processus non stationnaire de type DS (sans dérive).</p>`},
{n:`2`,pts:`3`,q:`Stratégie de test séquentielle (hypothèses, statistique, seuil à 5 %, conclusion). Conclusion finale sur l_wre ?`,out:`Test regression trend : modèle avec tendance déterministe
lm(formula = z.diff ~ z.lag.1 + 1 + tt + z.diff.lag)
              Estimate  Std. Error t value
(Intercept)  0.0512329  0.0710529   0.721
z.lag.1     -0.0095756  0.0111376  -0.860
tt           0.0001193  0.0001002   1.191
z.diff.lag   0.1398459  0.0668708   2.091

Test regression drift : modèle avec constante
              Estimate Std. Error t value
(Intercept)   0.057750   0.070908   0.814
z.lag.1      -0.008315   0.011098  -0.749
z.diff.lag    0.142998   0.066881   2.138

Test regression none : modèle sans constante
              Estimate  Std. Error t value
z.lag.1      0.0006844   0.0010233   0.669
z.diff.lag   0.1371614   0.0664459   2.064`,sol:`<p>Un retard. <b>Modèle [3]</b> : t<sub>ADF</sub> = −0.860 &gt; −3.43 (T = 250) : non-rejet de H<sub>0</sub> ρ = 0. Tendance : t<sub>b</sub> = 1.191 &lt; 3.12 : non significative → [2].</p><p><b>Modèle [2]</b> : t<sub>ADF</sub> = −0.749 &gt; −2.88 : non-rejet. t<sub>c</sub> = 0.814 &lt; 2.84 : non significative → [1].</p><p><b>Modèle [1]</b> : t<sub>ADF</sub> = 0.669 &gt; −1.95 : non-rejet. <b>l_wre est un DS sans dérive.</b></p><p class="small muted">Barème : 1.5 pt pour les tests ADF, 1 pt pour les tests sur la composante déterministe, 0.5 pour la conclusion.</p>`},
{n:`3`,pts:`1`,q:`r_wre = l_wre<sub>t</sub> − l_wre<sub>t−1</sub>. (a) Est-elle stationnaire ? (b) Un ARMA est-il justifié ?`,img:[`img/e23_rwre.jpg`,`Figures 3 et 4 : r_wre et ses autocorrélogrammes`],out:`Test regression none : modèle sans constante
              Estimate Std. Error t value
z.lag.1      -0.90329    0.08808  -10.26
z.diff.lag    0.05241    0.06718    0.78`,sol:`<p>(a) Le graphique ressemble à celui d'une série stationnaire. Modèle [1] : t<sub>ADF</sub> = −10.26 &lt; −1.95 : rejet de la racine unitaire, r_wre est stationnaire.</p><p>(b) Série stationnaire avec une autocorrélation d'ordre 1 significative à 5 % : un ARMA est justifié.</p>`}
]},
{h:`II.2 Modélisation de r_wre (3 pts)`, intro:`Les critères d'information préconisent un AR(1) sans constante.`, items:[
{n:`1`,pts:`1`,q:`Conditions sur les coefficients et les racines ; significativité à 5 %.`,out:`Series: r_wre
ARIMA(1,0,0) with zero mean
Coefficients:
         ar1
      0.1573
s.e.  0.0651
sigma^2 = 0.009806:  log likelihood = 210.44
AIC=-416.88   AICc=-416.83   BIC=-409.`,sol:`<p>t = 0.1573/0.0651 = 2.416 &gt; 1.96 : significatif. Racine : 1/0.1573 = 6.357 &gt; 1 : stationnarité satisfaite.</p>`},
{n:`2`,pts:`0.5`,q:`Ljung-Box jusqu'à l'ordre 10 : Q*(10) = 12.071. Hypothèses, loi, seuil, conclusion.`,sol:`<p>H<sub>0</sub> : ρ(1) = … = ρ(10) = 0 ; H<sub>1</sub> : ∃ i ≤ 10, ρ(i) ≠ 0. Sous H<sub>0</sub>, Q*(10) → χ²(10 − 1) = χ²(9). Seuil 5 % : 16.919. 12.071 &lt; 16.919 : non-rejet de l'absence d'autocorrélation.</p><p class="small muted">Le corrigé officiel recopie 12.791 au lieu de 12.071 ; sans conséquence.</p>`},
{n:`3`,pts:`1`,q:`Test d'absence d'effet ARCH à deux retards : régression, hypothèses, loi, seuil, conclusion.`,out:`ARCH LM-test; Null hypothesis: no ARCH effects
data:  AR1$residuals
Chi-squared = 21.84`,sol:`<p>Régression : ε̂<sub>t</sub>² = α<sub>0</sub> + α<sub>1</sub>ε̂<sub>t−1</sub>² + α<sub>2</sub>ε̂<sub>t−2</sub>² + u<sub>t</sub>, ε̂ résidus de l'AR(1). H<sub>0</sub> : α<sub>1</sub> = α<sub>2</sub> = 0 (pas d'effet ARCH) ; H<sub>1</sub> : α<sub>1</sub> ≠ 0 ou α<sub>2</sub> ≠ 0. LM → χ²(2), seuil 5.99. 21.84 &gt; 5.99 : rejet, <b>effet ARCH</b> (on pourrait estimer un GARCH(1,1)).</p>`}
]},
{h:`II.3 VAR : news climatiques et énergies renouvelables (8 pts)`, intro:`X<sub>t</sub> = (news<sub>t</sub>, r_wre<sub>t</sub>)', VAR(1) sans constante : X<sub>t</sub> = AX<sub>t−1</sub> + e<sub>t</sub>.`, items:[
{n:`1`,pts:`0.5`,q:`Donnez l'estimation de la matrice A.`,out:`Estimation results for equation news:
news = news.l1 + r_wre.l1
         Estimate Std. Error t value Pr(>|t|)
news.l1  -0.04218    0.06604  -0.639    0.524
r_wre.l1 -0.11630    0.17811  -0.653    0.514
Residual standard error: 0.2689 on 232 degrees of freedom

Estimation results for equation r_wre:
r_wre = news.l1 + r_wre.l1
         Estimate Std. Error t value Pr(>|t|)
news.l1   0.05425    0.02412   2.250   0.0254 *
r_wre.l1  0.14415    0.06505   2.216   0.0277 *
Residual standard error: 0.09821 on 232 degrees of freedom

Covariance matrix of residuals:
          news    r_wre
news  0.072262 0.003064
r_wre 0.003064 0.009607

Correlation matrix of residuals:
        news  r_wre
news  1.0000 0.1163
r_wre 0.1163 1.0000`,sol:`<p>Â = [[−0.042, −0.116], [0.054, 0.144]] (ligne 1 : équation de news ; ligne 2 : équation de r_wre).</p>`},
{n:`2`,pts:`1`,q:`Tests de causalité de Granger (α = 5 %) : hypothèses et conclusions.`,out:`Granger causality H0: news do not Granger-cause r_wre
F-Test = 5.0609, p-value = 0.02494

Granger causality H0: r_wre do not Granger-cause news
F-Test = 0.42638, p-value = 0.5141`,sol:`<p>r_wre → news : H<sub>0</sub> : a<sub>12</sub> = 0. F = 0.426, p-value = 51.4 % &gt; 5 % : non-rejet, r_wre ne cause pas news.</p><p>news → r_wre : H<sub>0</sub> : a<sub>21</sub> = 0. F = 5.061 &gt; 3.84 (F(1, ∞)), p-value = 2.49 % &lt; 5 % : rejet, <b>les news climatiques causent le rendement du secteur</b>.</p><p class="small muted">F = t² : 2.250² = 5.06 et 0.653² = 0.43.</p>`},
{n:`3`,pts:`3`,q:`(a) Ordre de Cholesky d'après les IRF. (b) Conclusions sur les relations entre news et rendement. (c) Chocs structurels w<sub>1t</sub>, w<sub>2t</sub>.`,img:[`img/e23_irf.jpg`,`Figure 10 : IRF du VAR(1), IC à 90 %`],sol:`<p>(a) Un choc sur news a un effet immédiat sur r_wre (panneau b) ; un choc sur r_wre n'a pas d'effet immédiat sur news (panneau c) : <b>news en premier</b>, r_wre en second. Cohérent avec Granger.</p><p>(b) Un choc positif de news augmente le rendement du secteur, significativement à 90 % pendant deux mois. Un choc sur r_wre n'a pas d'effet significatif sur news. Les IRF convergent vers 0 : VAR stationnaire.</p><p>(c) w<sub>1t</sub> = e<sub>1t</sub> ; w<sub>2t</sub> = e<sub>2t</sub> − (0.003064/0.072262)e<sub>1t</sub> = <b>e<sub>2t</sub> − 0.0424e<sub>1t</sub></b>, soit e<sub>2t</sub> = w<sub>2t</sub> + 0.0424w<sub>1t</sub>.</p>`},
{n:`4`,pts:`2`,q:`Chocs d'un écart-type du choc structurel : IRF à h = 0 et h = 1.`,sol:`<p><b>Choc sur news</b> : V(w<sub>1</sub>) = 0.072262 = (0.2688)². h = 0 : (0.268, 0.0424×0.268 = 0.0114). h = 1 : Â(0.268, 0.0114)' = (−0.042×0.268 − 0.116×0.0114 ; 0.054×0.268 + 0.144×0.0114) = <b>(−0.0125, 0.0161)</b>.</p><p><b>Choc sur r_wre</b> : V(w<sub>2</sub>) = 0.009607 − 0.003064²/0.072262 = 0.0095 = (0.0973)². h = 0 : (0, 0.0973). h = 1 : <b>(−0.0113, 0.0140)</b>.</p><p class="note">Le corrigé officiel écrit 0.146 pour la 2<sup>e</sup> composante du choc news à h = 1 : c'est 0.0161 (lisible aussi sur la figure 10 b, pic ≈ 0.016 à l'horizon 2).</p>`},
{n:`5`,pts:`1.5`,q:`(a) Comparez les IRF du VAR(1) et celles par projection locale : que dire de la validité du VAR(1) ? (b) Pourquoi les deux méthodes donnent-elles les mêmes IRF à h = 0 et h = 1 ?`,img:[`img/e23_lp.jpg`,`Figure 11 : IRF par projections locales, IC à 90 %`],sol:`<p>(a) Les deux jeux d'IRF sont très proches : le VAR(1) convient aux données.</p><p>(b) À h = 0, les chocs sont identiques donc les réponses aussi. À h = 1, le nombre de retards optimal est 1 : X<sub>t+1</sub> = AX<sub>t</sub> + e<sub>t+1</sub>, donc la projection locale à h = 1 estime B<sub>1</sub><sup>1</sup> = A, et l'IRF vaut Ae<sub>0</sub> comme dans le VAR. Les différences apparaissent à partir de h = 2.</p>`}
]}
]},
{
id:`e22`, tab:`Déc. 2022`, title:`Prix du pétrole et prix à la consommation aux États-Unis`,
meta:`Mercredi 7 décembre 2022 · 2 h · arrondir à 3 décimales · sujet trouvé dans le plan de cours 2024-25, sans corrigé officiel : corrigé rédigé ici`,
parts:[
{h:`I. Exercice`, intro:`Soit l'ARMA(1,1) : x<sub>t</sub> = 1 + 0.8x<sub>t−1</sub> + ε<sub>t</sub> + 0.4ε<sub>t−1</sub>, ε<sub>t</sub> ~ NID(0, σ² = 1).`, items:[
{n:`1`,pts:`–`,q:`Vérifiez les conditions de stationnarité et d'inversibilité.`,sol:`<p>(1 − 0.8L)x<sub>t</sub> = 1 + (1 + 0.4L)ε<sub>t</sub>. Racine AR : 1/0.8 = 1.25 &gt; 1 : stationnaire. Racine MA : 1 + 0.4z = 0 ⇒ z = −2.5, module 2.5 &gt; 1 : inversible.</p>`},
{n:`2`,pts:`–`,q:`Calculez E(x<sub>t</sub>).`,sol:`<p>m = 1 + 0.8m ⇒ m = 1/0.2 = <b>5</b>. Processus centré : x<sub>t</sub> = 0.8x<sub>t−1</sub> + ε<sub>t</sub> + 0.4ε<sub>t−1</sub>.</p>`},
{n:`3`,pts:`–`,q:`Calculez V(x<sub>t</sub>) et les trois premières autocorrélations.`,sol:`<p>E(x<sub>t</sub>ε<sub>t−1</sub>) = (0.8 + 0.4)σ² = 1.2.</p><p>γ(0) = 0.8γ(1) + σ² + 0.4×1.2 = 0.8γ(1) + 1.48 ; γ(1) = 0.8γ(0) + 0.4.</p><p>γ(0) = 0.64γ(0) + 0.32 + 1.48 ⇒ 0.36γ(0) = 1.8 ⇒ <b>γ(0) = 5</b> ; <b>γ(1) = 4.4</b> ; γ(2) = 0.8×4.4 = 3.52 ; γ(3) = 2.816.</p><p><b>ρ(1) = 0.88 ; ρ(2) = 0.704 ; ρ(3) = 0.563.</b></p><p class="small muted">Contrôle par la formule fermée : γ(0) = (1 + 2×0.8×0.4 + 0.16)/(1 − 0.64) = 1.8/0.36 = 5.</p>`}
]},
{h:`II.1 Caractérisation du prix du pétrole`, intro:`Données mensuelles 2010:1 à 2022:10 (154 observations). Régressions ADF (gretl) pour l_oil_price, T = 151.`, img:[`img/e22_series.jpg`,`Figure 1 : l_oil_price et l_cpi`], items:[
{n:`1`,pts:`–`,q:`Stratégie de test séquentielle (α = 5 %). Conclusion finale sur le prix du pétrole ?`,out:`Variable dépendante: d_l_oil_price
                   coefficient   erreur std.  t de Student
  l_oil_price_1    −0,000215222  0,00208422     −0,1033
  d_l_oil_price_1   0,303569     0,0797933       3,804
  d_l_oil_price_2  −0,239367     0,0799585      −2,994

Variable dépendante: d_l_oil_price
                   coefficient  erreur std.  t de Student
  const             0,217003     0,107658        2,016
  l_oil_price_1    −0,0515103    0,0255317      −2,018
  d_l_oil_price_1   0,321030     0,0794538       4,040
  d_l_oil_price_2  −0,204532     0,0810086      −2,525

Variable dépendante: d_l_oil_price
                   coefficient   erreur std.  t de Student
  const             0,241957     0,130118        1,860
  l_oil_price_1    −0,0559946    0,0287402      −1,948
  d_l_oil_price_1   0,323330     0,0799737       4,043
  d_l_oil_price_2  −0,200247     0,0822034      −2,436
  time             −7,73258e-05  0,000224964    −0,3437`,sol:`<p class="note info">Attention à l'ordre : gretl affiche ici [1], puis [2], puis [3]. On lit quand même dans l'ordre [3] → [2] → [1].</p><p><b>Modèle [3]</b> (3<sup>e</sup> bloc, avec time) : t<sub>ADF</sub> = −1.948 &gt; −3.45 : non-rejet de ρ = 0. Tendance : t<sub>b</sub> = −0.344, |t<sub>b</sub>| &lt; 3.14 : non significative → [2].</p><p><b>Modèle [2]</b> (2<sup>e</sup> bloc) : t<sub>ADF</sub> = −2.018 &gt; −2.89 : non-rejet. Constante : t<sub>c</sub> = 2.016 &lt; 2.86 : non significative (même si &gt; 1.96 : piège !) → [1].</p><p><b>Modèle [1]</b> (1<sup>er</sup> bloc) : t<sub>ADF</sub> = −0.103 &gt; −1.95 : non-rejet. <b>l_oil_price est DS sans dérive</b> : on modélise sa différence première.</p>`}
]},
{h:`II.2 Modélisation du prix du pétrole`, intro:`AIC et HQC préconisent un AR(2) pour d_l_oil_price.`, items:[
{n:`1`,pts:`–`,q:`Les conditions sur les coefficients et les racines sont-elles satisfaites ?`,out:`ARMA, observations 2010:02-2022:10 (T = 153), variable dépendante : d_l_oil_price
          Coefficient  Erreur std.     z     p. critique
  φ1         0,301       0,078       3,839     0,0001
  φ2        −0,237       0,078      −3,030     0,0024
Ec. type des innovations 0,106364   Critère d'Akaike −245,3391
                  Réel     Imaginaire   Modulo   Fréquence
AR  Racine 1     0,6348    −1,9530      2,0536    −0,2000
    Racine 2     0,6348     1,9530      2,0536     0,2000`,sol:`<p>|z| = 3.839 et 3.030 &gt; 1.96 : φ<sub>1</sub> et φ<sub>2</sub> significatifs à 5 %. Racines complexes de module 2.0536 &gt; 1 (gretl donne les racines elles-mêmes) : condition de stationnarité satisfaite. Racines complexes ⇒ autocorrélations oscillantes.</p>`},
{n:`2`,pts:`–`,q:`Ljung-Box jusqu'à l'ordre 10 : Q*(10) = 2.791. Hypothèses, loi, seuil, conclusion.`,sol:`<p>H<sub>0</sub> : ρ(1) = … = ρ(10) = 0 sur les résidus. Q*(10) → χ²(10 − 2) = χ²(8), seuil 15.507. 2.791 &lt; 15.507 : non-rejet, résidus non autocorrélés.</p>`},
{n:`3`,pts:`–`,q:`Jarque-Bera : JB = 190.168. Hypothèses, loi, seuil, conclusion.`,sol:`<p>H<sub>0</sub> : S = 0 et K = 3 ; H<sub>1</sub> : S ≠ 0 ou K ≠ 3. JB → χ²(2), seuil 5.99. 190.168 &gt; 5.99 : rejet de la normalité (le choc du Covid en 2020 crée des valeurs extrêmes).</p>`},
{n:`4`,pts:`–`,q:`Données : 2022:08 l_oil = 4.516, d_l_oil = −0.083 ; 2022:09 : 4.428, −0.087 ; 2022:10 : 4.466, 0.038. Prévoyez d_l_oil_price, l_oil_price et oil_price en 2022:11.`,sol:`<p>Pas de constante dans le tableau : d̂<sub>2022:11</sub> = 0.301×0.038 + (−0.237)×(−0.087) = 0.0114 + 0.0206 = <b>0.032</b>.</p><p>l̂ = 4.466 + 0.032 = <b>4.498</b> ; oil_price prévu = exp(4.498) ≈ <b>89.84</b> dollars.</p>`}
]},
{h:`II.3 Modèle VAR`, intro:`l_cpi est DS sans dérive. VAR(1) avec constante sur (d_l_oil_price, d_l_cpi), T = 152.`, items:[
{n:`1`,pts:`–`,q:`Test d'absence de causalité de Granger (α = 5 %) : hypothèses, seuil, conclusion.`,out:`Équation 1 : d_l_oil_price
                  Coefficient  Erreur std.  t de Student  p. critique
  const             0,013        0,011         1,094        0,276
  d_l_oil_price_1   0,319        0,091         3,473        0,000
  d_l_cpi_1        −5,907        3,706        −1,594        0,113
  Tous les retards de d_l_cpi        F(1, 149) = 2,539

Équation 2 : d_l_cpi
  const             0,001        0,0002        5,209        0,0000
  d_l_oil_price_1   0,007        0,002         3,832        0,0002
  d_l_cpi_1         0,409        0,075         5,421        0,0000
  Tous les retards de d_l_oil_price  F(1, 149) = 14,683`,sol:`<p>d_l_cpi → d_l_oil : H<sub>0</sub> : a<sub>12</sub> = 0. F = 2.539 &lt; F<sub>5 %</sub>(1, 149) ≈ 3.90 (entre 3.92 pour 120 ddl et 3.84 pour ∞) : non-rejet, l'inflation ne cause pas le prix du pétrole.</p><p>d_l_oil → d_l_cpi : H<sub>0</sub> : a<sub>21</sub> = 0. F = 14.683 &gt; 3.90 : rejet, <b>le prix du pétrole cause les prix à la consommation</b>. Causalité unidirectionnelle.</p><p class="small muted">Une seule restriction : F = t² (3.832² = 14.68 ; 1.594² = 2.54).</p>`},
{n:`2`,pts:`–`,q:`Σ<sub>e</sub> = [[118.72, 1.386], [1.386, 0.050]] × 10<sup>−4</sup>, corrélation 0.574. (a) En justifiant l'ordre, calculez w<sub>1t</sub> (d_l_oil) et w<sub>2t</sub> (d_l_cpi). (b) IRF instantanées (h = 0) pour des chocs d'un écart-type. (c) Commentez les IRF.`,img:[`img/e22_irf.jpg`,`Figure 3 : fonctions impulsion-réponse`],sol:`<p>(a) d_l_oil en premier : le pétrole cause l'inflation (Granger) et son prix se forme sur le marché mondial ; il est plausible qu'il ne réagisse pas dans le mois à l'inflation américaine. Sur la figure, d_l_cpi → d_l_oil vaut 0 à h = 0.</p><p>w<sub>1t</sub> = e<sub>1t</sub> ; w<sub>2t</sub> = e<sub>2t</sub> − (1.386/118.72)e<sub>1t</sub> = <b>e<sub>2t</sub> − 0.0117e<sub>1t</sub></b>.</p><p>(b) Choc pétrole : σ<sub>1</sub> = √0.011872 = 0.109 ; h = 0 : <b>(0.109, 0.0117×0.109 = 0.00127)</b>.</p><p>Choc inflation : V(w<sub>2</sub>) = 0.050×10<sup>−4</sup> − (1.386×10<sup>−4</sup>)²/(118.72×10<sup>−4</sup>) = 3.38×10<sup>−6</sup> = (0.00184)² ; h = 0 : <b>(0, 0.00184)</b>.</p><p class="small muted">Pour aller plus loin, h = 1 : A = [[0.319, −5.907], [0.007, 0.409]] donne (0.0272, 0.00128) et (−0.0109, 0.00075).</p><p>(c) Un choc pétrolier augmente immédiatement l'inflation mensuelle (≈ +0.13 %), effet qui s'éteint en 4 à 5 mois. Un choc d'inflation fait légèrement baisser le prix du pétrole le mois suivant, effet transitoire et peu significatif (cohérent avec l'absence de causalité). Toutes les IRF reviennent à 0 : VAR stationnaire.</p>`},
{n:`3`,pts:`–`,q:`Johansen entre l_oil_price et l_cpi : rang 0 : trace 58.115 [0.000] ; rang 1 : 5.7514 [0.218]. (a) Le test est-il pertinent ? (b) Hypothèses et nombre de relations.`,sol:`<p>(a) Oui : les deux séries en niveau sont I(1) (II.1 pour le pétrole, énoncé pour le CPI).</p><p>(b) H<sub>0</sub> : r ≤ 0 contre r &gt; 0 : p = 0.000 &lt; 5 %, rejet. H<sub>0</sub> : r ≤ 1 contre r &gt; 1 : p = 0.218 &gt; 5 %, non-rejet. <b>Une relation de cointégration</b> : il faudrait estimer un VECM plutôt qu'un VAR en différences.</p>`}
]}
]}
];
