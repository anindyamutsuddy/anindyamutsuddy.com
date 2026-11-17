* ===========================================================================
*  Long-run performance effects of joint ventures
*  Analysis syntax: Anindya Mutsuddy
*  MBA thesis, Corporate Finance, KU Leuven, 2024/25
*
*  HOW TO READ THIS FILE
*
*    [RECOVERED]      Line taken verbatim from the Notes stored inside the
*                     original SPSS .spv output files. 30 output files were
*                     parsed and 170 distinct command and sub-command lines
*                     were recovered. These lines are evidence of what was
*                     actually executed.
*
*    [RECONSTRUCTED]  Line written to join the recovered lines into a single
*                     runnable program. It is not evidence of what was
*                     originally run; it is the connective tissue.
*
*  STATUS: the [RECOVERED] lines are evidenced. The [RECONSTRUCTED] lines have
*  not been executed, SPSS was not available on the machine where this file
*  was assembled. Run it on a known dataset before treating the output as a
*  check on the reported tables.
* ===========================================================================.

* ---------------------------------------------------------------------------
*  SECTION 0. Sample construction
*  Two sector files, stacked. ChemicalJV_Dummy flags the chemical sector.
* ---------------------------------------------------------------------------
* [RECONSTRUCTED]
ADD FILES /FILE='chemical_sector.sav'
          /FILE='pharma_sector.sav'
          /IN=SectorOrder.
EXECUTE.
DATASET NAME Thesis WINDOW=FRONT.

* [RECONSTRUCTED] 1 = chemical, 0 = pharmaceutical
COMPUTE ChemicalJV_Dummy = SectorOrder.
EXECUTE.
COMPUTE CONST = 1.
EXECUTE.

* ---------------------------------------------------------------------------
*  SECTION 1. Descriptives and distributional inspection
* ---------------------------------------------------------------------------
* [RECOVERED]
DESCRIPTIVES VARIABLES=BHAR RD_Intensity ROA LN_Total_Assets Firm_Age_in_years
  /STATISTICS=MEAN STDDEV MIN MAX.

* [RECOVERED]: percentile-based inspection and extreme-value listing
EXAMINE VARIABLES=BHAR RD_Intensity ROA Total_Assets Firm_Equity_stake_in_JV_Dummy
  /PERCENTILES(5,10,25,50,75,90,95) HAVERAGE
  /STATISTICS DESCRIPTIVES EXTREME.

* ---------------------------------------------------------------------------
*  SECTION 2. Univariate test on the pooled sample  (H1a, thesis Table 6)
* ---------------------------------------------------------------------------
* [RECONSTRUCTED]  No one-sample command appears in the recovered record; this
*                  is the standard procedure for the reported test.
T-TEST /TESTVAL=0
  /VARIABLES=BHAR
  /CRITERIA=CI(.95).

* ---------------------------------------------------------------------------
*  SECTION 3. Sector difference  (H1b)
* ---------------------------------------------------------------------------
* [RECOVERED] command and sub-commands
T-TEST GROUPS=ChemicalJV_Dummy(0 1)
  /MISSING=ANALYSIS
  /VARIABLES=BHAR
  /CRITERIA=CI(.95).

* ---------------------------------------------------------------------------
*  SECTION 4. Correlation matrix  (thesis Table 5)
* ---------------------------------------------------------------------------
* [RECOVERED]
CORRELATIONS
  /VARIABLES=BHAR LN_Total_Assets RD_Intensity ROA
  /PRINT=TWOTAIL NOSIG
  /MISSING=PAIRWISE.

* ---------------------------------------------------------------------------
*  SECTION 5. Model 1b: sector and size on pooled BHAR  (thesis Table 7)
* ---------------------------------------------------------------------------
* [RECOVERED]: the /DEPENDENT, /METHOD=ENTER and /STATISTICS lines are verbatim
REGRESSION
  /MISSING LISTWISE
  /STATISTICS COEFF OUTS R ANOVA
  /CRITERIA=PIN(.05) POUT(.10)
  /DEPENDENT BHAR
  /METHOD=ENTER LN_Total_Assets ChemicalJV_Dummy
  /RESIDUALS HISTOGRAM(ZRESID) NORMPROB(ZRESID)
  /SCATTERPLOT=(*ZRESID ,*ZPRED)
  /SAVE PRED ZPRED RESID ZRESID DFBETA SDBETA.

* ---------------------------------------------------------------------------
*  SECTION 6. Model 2a: profitability on pooled BHAR
* ---------------------------------------------------------------------------
* [RECOVERED]
REGRESSION
  /MISSING LISTWISE
  /STATISTICS COEFF OUTS R ANOVA COLLIN TOL
  /CRITERIA=PIN(.05) POUT(.10) TOLERANCE(.0001)
  /DEPENDENT BHAR
  /METHOD=ENTER LN_Total_Assets ROA
  /RESIDUALS HISTOGRAM(ZRESID) NORMPROB(ZRESID)
  /SCATTERPLOT=(*ZRESID ,*ZPRED).

* ---------------------------------------------------------------------------
*  SECTION 7. Model 3: R&D intensity in the pharmaceutical subsample
* ---------------------------------------------------------------------------
* [RECONSTRUCTED] split; the model line itself is recovered
SPLIT FILE BY ChemicalJV_Dummy.
* [RECOVERED]
REGRESSION
  /MISSING LISTWISE
  /STATISTICS COEFF OUTS R ANOVA COLLIN TOL ZPP
  /CRITERIA=PIN(.05) POUT(.10)
  /DEPENDENT BHAR
  /METHOD=ENTER LN_Total_Assets ROA RD_Intensity
  /RESIDUALS HISTOGRAM(ZRESID) NORMPROB(ZRESID)
  /SCATTERPLOT=(*ZRESID ,*ZPRED)
  /SAVE PRED ZPRED RESID ZRESID DFBETA SDBETA.
* [RECONSTRUCTED]
SPLIT FILE OFF.

* ---------------------------------------------------------------------------
*  SECTION 8. Specification search actually run
*  These /METHOD=ENTER lines were recovered verbatim. They are the models that
*  were tested and set aside: centred variables, quadratic terms, interaction
*  terms, and the JV-characteristic controls.
* ---------------------------------------------------------------------------
* [RECOVERED]
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER LN_Total_Assets ChemicalJV_Dummy LN_Total_Assets_SQ ChemicalJV_Dummy_SQ.

* [RECOVERED]: centred variables, to address collinearity between size and its square
COMPUTE Age_C      = Firm_Age_in_years - 65.81.
COMPUTE RDInt_C    = RD_Intensity     - 0.05059.
COMPUTE ROA_C      = ROA               - 0.03316.
COMPUTE LNAssets_C = LN_Total_Assets   - 17.20.
EXECUTE.
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER ChemicalJV_Dummy Age_C DomesticJV_Dummy RDInt_C ROA_C LNAssets_C.

* [RECOVERED]: quadratic and interaction terms
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER LN_Total_Assets ROA RD_Intensity LN_Total_Assets_SQ ROA_SQ RD_Intensity_SQ.

* [RECOVERED]
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER RD_Intensity LN_Total_Assets ROA RD_Intensity_SQ ROA_SQ LN_Total_Assets_SQ RDxROA.

* [RECOVERED]: sector-interacted R&D and domestic-JV terms
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER RD_Intensity ROA LN_TOTAL_ASSETS ParentFirmRDxChemicalJV DomesticJVxChemicalJV.

* [RECOVERED]
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER ParentFirmRDxChemicalJV DomesticJVxChemicalJV Firm_Equity_stakexChemicalJV.

* [RECOVERED]: JV characteristics entered as controls
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER Firm_Age_in_years LN_TOTAL_ASSETS RD_Intensity ROA DomesticJV_Dummy.

* [RECOVERED]
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER RD_Intensity ROA Firm_Age_in_years DomesticJV_Dummy Is_JV_an_equity_balanced_JV_Dummy.

* [RECOVERED]: partner-industry similarity
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER Is_JV_partner_operating_in_similar_industry_Dummy RD_Intensity ROA Total_Assets.

* ---------------------------------------------------------------------------
*  SECTION 9. Heteroskedasticity: the auxiliary regression
*  The recovered record regresses squared residuals on their own predicted
*  values, a White-type test run by hand rather than through a menu option.
* ---------------------------------------------------------------------------
* [RECOVERED]
REGRESSION /DEPENDENT BHAR /MISSING LISTWISE
  /METHOD=ENTER LN_Total_Assets ROA RD_Intensity
  /SAVE PRED(PRE_1) RESID(RES_1) LEVER(LEV_1).
* [RECONSTRUCTED] the squared-residual variable the record names
COMPUTE RES1_SQ = RES_1 * RES_1.
EXECUTE.
* [RECOVERED]
REGRESSION /DEPENDENT RES1_SQ /MISSING LISTWISE
  /METHOD=ENTER PRE_2 pre_2_squared_2
  /STATISTICS COEFF OUTS R ANOVA.

* ---------------------------------------------------------------------------
*  SECTION 10. HC3 heteroskedasticity-consistent standard errors
*  The recovered record shows the leverage and residual saves that this
*  computation requires, and an output block titled "HC3 Robust Coefficients".
*  The block below is a direct implementation of HC3; it is not the original
*  block, which was not preserved.
* ---------------------------------------------------------------------------
* [RECONSTRUCTED]
MATRIX.
GET X /VARIABLES=CONST LN_Total_Assets ChemicalJV_Dummy.
GET Y /VARIABLES=BHAR.
COMPUTE N = NROW(X).
COMPUTE XTX = T(X) * X.
COMPUTE XTXI = INV(XTX).
COMPUTE B = XTXI * T(X) * Y.
COMPUTE E = Y - X * B.
COMPUTE H = X * XTXI * T(X).
COMPUTE D = MAKE(N, 1, 0).
LOOP I = 1 TO N.
COMPUTE D(I,1) = E(I,1)**2 / (1 - H(I,I))**2.
END LOOP.
COMPUTE MEAT = T(X) * DIAG(D) * X.
COMPUTE V = XTXI * MEAT * XTXI.
COMPUTE SE = SQRT(DIAG(V)).
PRINT SE /TITLE='HC3 standard errors' /FORMAT='F10.6'.
END MATRIX.

* ---------------------------------------------------------------------------
*  SECTION 11. Heteroskedasticity remedy: generalised linear models
*  GENLIN was used on the same specifications with robust covariance
*  estimation, as an alternative to the OLS route.
* ---------------------------------------------------------------------------
* [RECOVERED]
GENLIN BHAR WITH RD_Intensity ROA LN_Total_Assets
  /MODEL BHAR INTERCEPT=YES
  /CRITERIA SCALE=MLE COVB=ROBUST PCONVERGE=1E-006(ABSOLUTE) SINGULAR=1E-012 ANALYSISTYPE=3(WALD)
  /PRINT CPS DESCRIPTIVES MODELINFO FIT SUMMARY SOLUTION.

* [RECOVERED]
UNIANOVA BHAR BY DomesticJV_Dummy Is_JV_an_equity_balanced_JV_Dummy
  WITH RD_Intensity ROA
  /METHOD=SSTYPE(3)
  /PRINT PARAMETER
  /CRITERIA=ALPHA(.05).

* ---------------------------------------------------------------------------
*  SECTION 12. Event-time restructuring
*  The 36-month windows do not share a common calendar axis, so the data were
*  reshaped wide-to-long around the event month before the time-series work.
* ---------------------------------------------------------------------------
* [RECOVERED]: variable names from the restructuring step
*   /VARIABLES=BHAR_1 TO BHAR_46
*   /VARIABLES=BHAR.1.00 TO BHAR.46.00
*   /VARIABLES=BHAR_Firm1 TO BHAR_FirmN
* [RECONSTRUCTED] the procedure itself
VARSTOCASES
  /MAKE BHAR_M FROM BHAR_1 TO BHAR_46
  /INDEX = EventMonth
  /KEEP = ID_Number ParentFirm ChemicalJV_Dummy ROA RD_Intensity LN_Total_Assets
  /NULL = KEEP.
EXECUTE.

* ---------------------------------------------------------------------------
*  End of file
* ---------------------------------------------------------------------------.
