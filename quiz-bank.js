const EDITED_QUIZ = [
  {
    "word": "substantial",
    "distractors": [
      "わずかな",
      "一時的な",
      "平均的な"
    ],
    "sentence": "The renovation required a substantial investment, exceeding the original budget by a wide margin.",
    "options": [
      "The investment was considerably larger than expected.",
      "The investment was smaller than expected but took longer.",
      "The investment matched the initial budget exactly.",
      "The investment was postponed because it was unnecessary."
    ],
    "why": "exceeding the original budget shows the amount was large."
  },
  {
    "word": "mitigate",
    "distractors": [
      "完全に取り除く",
      "さらに悪化させる",
      "原因を特定する"
    ],
    "sentence": "Although better insulation can mitigate winter heat loss, it cannot prevent it entirely.",
    "options": [
      "Insulation reduces heat loss without necessarily eliminating it.",
      "Insulation prevents every form of heat loss.",
      "Insulation identifies the cause but does not reduce heat loss.",
      "Insulation increases heat loss during winter."
    ],
    "why": "Although and cannot entirely distinguish reduction from elimination."
  },
  {
    "word": "prevalent",
    "distractors": [
      "特定の場所に限られた",
      "急速に減少している",
      "新しく導入された"
    ],
    "sentence": "The practice is prevalent in coastal towns but remains uncommon inland.",
    "options": [
      "The practice is widespread near the coast but unusual inland.",
      "The practice is equally common in both areas.",
      "The practice began inland and spread to coastal towns.",
      "The practice is uncommon near the coast but widespread inland."
    ],
    "why": "The contrast limits where the practice is common."
  },
  {
    "word": "allocate",
    "distractors": [
      "回収する",
      "無計画に消費する",
      "合計する"
    ],
    "sentence": "Rather than allocating additional funds to roads, the council decided to invest in bus services.",
    "options": [
      "The council chose to direct extra money towards buses instead of roads.",
      "The council divided extra money equally between roads and buses.",
      "The council withdrew all funding from public transport.",
      "The council invested in roads because bus services were too expensive."
    ],
    "why": "Rather than contrasts the two spending choices."
  },
  {
    "word": "inherent",
    "distractors": [
      "外部から加えられた",
      "偶然生じた",
      "後から取り除かれた"
    ],
    "sentence": "Some uncertainty is inherent in forecasting, even when the available data are reliable.",
    "options": [
      "Forecasting naturally involves uncertainty despite reliable information.",
      "Reliable information completely removes uncertainty from forecasts.",
      "Uncertainty arises only when the data are unreliable.",
      "Forecasting creates unreliable data in every case."
    ],
    "why": "Even when introduces a condition that does not remove inherent uncertainty."
  },
  {
    "word": "consecutive",
    "distractors": [
      "不定期の",
      "同時に起こる",
      "互いに無関係な"
    ],
    "sentence": "After three consecutive years of declining sales, the company recorded a modest increase.",
    "options": [
      "Sales fell for three years in a row before rising slightly.",
      "Sales rose for three years before falling slightly.",
      "Sales fell in three unrelated years and never recovered.",
      "Sales rose and fell simultaneously over three years."
    ],
    "why": "Consecutive means one after another; after gives the sequence."
  },
  {
    "word": "compelling",
    "distractors": [
      "根拠が弱い",
      "解釈が曖昧な",
      "詳しいが説得力に欠ける"
    ],
    "sentence": "The initial findings were interesting, but the evidence became compelling only after independent replication.",
    "options": [
      "Independent repetition made the evidence persuasive.",
      "The initial evidence was conclusive without further testing.",
      "Replication weakened the evidence despite interesting findings.",
      "The findings became persuasive because replication was unnecessary."
    ],
    "why": "Only after identifies when the evidence became convincing."
  },
  {
    "word": "constraint",
    "distractors": [
      "解決策",
      "利益",
      "予測"
    ],
    "sentence": "Limited funding was a constraint on the project, rather than a reason to abandon it altogether.",
    "options": [
      "Funding limited the project but did not require its cancellation.",
      "Funding was unlimited, so cancellation was unnecessary.",
      "The project was abandoned entirely because of its cost.",
      "Funding was increased to remove every limitation."
    ],
    "why": "Rather than distinguishes a limitation from cancellation."
  },
  {
    "word": "disparity",
    "distractors": [
      "共通点",
      "一時的な変動",
      "平均値"
    ],
    "sentence": "The disparity in access persisted even after the average level of service improved.",
    "options": [
      "Overall service improved, but unequal access remained.",
      "Improved average service removed all differences in access.",
      "Access became equal because service quality declined.",
      "The average service level remained unchanged despite equal access."
    ],
    "why": "Average improvement does not necessarily remove differences."
  },
  {
    "word": "deteriorate",
    "distractors": [
      "回復する",
      "安定する",
      "徐々に改善する"
    ],
    "sentence": "Road conditions may deteriorate if routine maintenance is postponed for several years.",
    "options": [
      "Delaying maintenance can cause roads to become worse.",
      "Postponing maintenance guarantees that roads remain safe.",
      "Road conditions improve automatically without maintenance.",
      "Maintenance is delayed because roads have already improved."
    ],
    "why": "If introduces the condition under which worsening may occur."
  },
  {
    "word": "feasible",
    "distractors": [
      "理論上は可能だが実行困難な",
      "すでに実施済みの",
      "絶対に必要な"
    ],
    "sentence": "The proposal is technically feasible, provided that adequate funding can be secured.",
    "options": [
      "The plan can be carried out if enough funding is obtained.",
      "Funding is guaranteed because the plan is technically sound.",
      "The plan has already been implemented successfully.",
      "The plan is impossible regardless of funding."
    ],
    "why": "Provided that introduces a condition, not a guarantee."
  },
  {
    "word": "negligible",
    "distractors": [
      "重大な",
      "徐々に増える",
      "測定不能な"
    ],
    "sentence": "The change was statistically detectable but had a negligible effect on daily life.",
    "options": [
      "A measurable change had very little practical impact.",
      "The change was too small to detect in the study.",
      "The change had a major effect on everyday life.",
      "Daily life changed considerably despite no measurable result."
    ],
    "why": "Detectability and practical importance are different."
  },
  {
    "word": "abundant",
    "distractors": [
      "不足している",
      "均等に配分された",
      "必要最低限の"
    ],
    "sentence": "Although water is abundant in the region, many villages lack access to safe drinking water.",
    "options": [
      "Plenty of water exists, but safe access is not universal.",
      "Every village has safe water because supplies are plentiful.",
      "Water is scarce in every part of the region.",
      "The region has safe water only because demand is low."
    ],
    "why": "Availability of a resource differs from access to it."
  },
  {
    "word": "accumulate",
    "distractors": [
      "分散する",
      "取り除く",
      "一定に保つ"
    ],
    "sentence": "Small amounts of waste may accumulate over time unless they are regularly removed.",
    "options": [
      "Waste can gradually build up without regular removal.",
      "Regular removal makes waste build up faster.",
      "Waste disappears gradually when left alone.",
      "Waste can accumulate only when it is removed daily."
    ],
    "why": "Unless specifies what is needed to prevent accumulation."
  },
  {
    "word": "adjacent",
    "distractors": [
      "離れた",
      "内部にある",
      "対角線上の"
    ],
    "sentence": "The proposed car park would be adjacent to the school, raising concerns about noise among parents.",
    "options": [
      "The planned car park would be next to the school, causing concern.",
      "The car park would be far from the school but affect noise levels.",
      "Parents objected because the car park had already been demolished.",
      "The school would be inside the new car park."
    ],
    "why": "Adjacent describes proximity; raising concerns describes the consequence."
  },
  {
    "word": "advocate",
    "distractors": [
      "反対する",
      "単に観察する",
      "強制する"
    ],
    "sentence": "Some experts advocate a gradual transition rather than an immediate ban on older vehicles.",
    "options": [
      "Some experts support a phased change instead of an instant ban.",
      "Some experts support banning older vehicles immediately.",
      "All experts oppose any change to vehicle policy.",
      "Experts have already enforced an immediate ban."
    ],
    "why": "Advocate means support; rather than contrasts alternatives."
  },
  {
    "word": "ambiguous",
    "distractors": [
      "一義的で明確な",
      "根拠がない",
      "詳細すぎる"
    ],
    "sentence": "The instructions were ambiguous, so two teams followed different but reasonable procedures.",
    "options": [
      "Unclear instructions allowed more than one reasonable interpretation.",
      "Both teams ignored clear instructions deliberately.",
      "The procedures were identical despite the unclear wording.",
      "The instructions explicitly required two different procedures."
    ],
    "why": "Ambiguity permits multiple interpretations."
  },
  {
    "word": "assess",
    "distractors": [
      "実行する",
      "無条件に承認する",
      "予測だけをする"
    ],
    "sentence": "Researchers assessed the programme by comparing outcomes before and after its introduction.",
    "options": [
      "Researchers evaluated the programme using results from two periods.",
      "Researchers introduced the programme without measuring outcomes.",
      "Researchers predicted future outcomes without using past results.",
      "Researchers approved the programme before collecting any evidence."
    ],
    "why": "The comparison is the method of evaluation."
  },
  {
    "word": "attain",
    "distractors": [
      "維持する",
      "放棄する",
      "目標を設定する"
    ],
    "sentence": "Few schools can attain the new standard without additional teacher training.",
    "options": [
      "Most schools need further training to reach the required standard.",
      "Most schools already meet the standard without training.",
      "Training prevents schools from achieving the standard.",
      "The new standard was abandoned because training was unavailable."
    ],
    "why": "Few ... without signals that training is generally needed."
  },
  {
    "word": "bias",
    "distractors": [
      "公平な判断",
      "偶然の誤差のみ",
      "客観的な基準"
    ],
    "sentence": "Selecting only satisfied customers for the survey introduced bias into the results.",
    "options": [
      "The selection process made the results unrepresentative of all customers.",
      "The survey represented all customers equally.",
      "Satisfied customers were deliberately excluded from the survey.",
      "The selection guaranteed that all responses were accurate."
    ],
    "why": "One-sided selection distorts representation."
  },
  {
    "word": "cease",
    "distractors": [
      "継続する",
      "再開する",
      "速度を落とす"
    ],
    "sentence": "The factory will cease production temporarily while its equipment is being upgraded.",
    "options": [
      "Production will stop for a limited time during the upgrade.",
      "Production will continue at a slower pace during the upgrade.",
      "Production will permanently end once the equipment is improved.",
      "Production will restart before the upgrade begins."
    ],
    "why": "Temporarily limits the duration of the stoppage."
  },
  {
    "word": "coherent",
    "distractors": [
      "矛盾した",
      "無関係な",
      "詳細だが筋が通らない"
    ],
    "sentence": "Although the report contained extensive data, it failed to provide a coherent explanation of the pattern.",
    "options": [
      "The report had plenty of data but lacked a logically connected explanation.",
      "The report offered a clear explanation despite having little data.",
      "The data themselves were necessarily false.",
      "The report explained the pattern logically because it was detailed."
    ],
    "why": "Quantity of data does not guarantee a coherent explanation."
  },
  {
    "word": "coincide",
    "distractors": [
      "異なる時期に起こる",
      "互いに打ち消し合う",
      "必ず原因となる"
    ],
    "sentence": "The increase in demand coincided with a price rise, although neither event was shown to cause the other.",
    "options": [
      "Demand and prices rose at the same time without proven causation.",
      "The demand increase was proven to cause the price rise.",
      "Prices rose only after demand returned to normal.",
      "The two events could not have occurred together."
    ],
    "why": "Coincidence does not establish causation."
  },
  {
    "word": "commodity",
    "distractors": [
      "公共サービス",
      "個人の権利",
      "企業の利益"
    ],
    "sentence": "Once regarded as a rare luxury, the material became a widely traded commodity.",
    "options": [
      "The material changed from a luxury into a commonly traded product.",
      "The material stopped being bought and sold after becoming rare.",
      "The material became a public service available without charge.",
      "The material remained a rare luxury with no market."
    ],
    "why": "Once ... became describes the change in market status."
  },
  {
    "word": "comprise",
    "distractors": [
      "除外する",
      "置き換える",
      "比較する"
    ],
    "sentence": "Three regional offices comprise the network, each serving a different geographical area.",
    "options": [
      "The network consists of three offices covering separate areas.",
      "The network excludes all regional offices.",
      "Each regional office contains three complete networks.",
      "The three offices serve exactly the same area."
    ],
    "why": "Comprise here means constitute or make up."
  },
  {
    "word": "concurrent",
    "distractors": [
      "順番に起こる",
      "長期間中断された",
      "互いに正反対の"
    ],
    "sentence": "Concurrent changes in tax rates and consumer demand made it difficult to identify the cause of the downturn.",
    "options": [
      "Simultaneous changes complicated efforts to determine why activity fell.",
      "The two changes occurred separately, revealing the cause clearly.",
      "Tax rates alone were proven to cause the downturn.",
      "Consumer demand stayed constant while taxes changed."
    ],
    "why": "Concurrent means simultaneous; multiple changes complicate attribution."
  },
  {
    "word": "controversial",
    "distractors": [
      "広く合意された",
      "ほとんど知られていない",
      "議論の余地がない"
    ],
    "sentence": "The measure remains controversial despite evidence that it reduced overall expenditure.",
    "options": [
      "The measure still divides opinion although spending fell.",
      "Everyone supports the measure because spending decreased.",
      "The measure was rejected because expenditure increased.",
      "There is no evidence that spending changed."
    ],
    "why": "Despite separates evidence of savings from public disagreement."
  },
  {
    "word": "conventional",
    "distractors": [
      "革新的な",
      "例外的な",
      "実験段階の"
    ],
    "sentence": "The new technique uses less water than conventional methods, but it requires expensive equipment.",
    "options": [
      "The newer approach saves water compared with established methods but has equipment costs.",
      "Established methods save more water and require expensive equipment.",
      "The new method is cheaper in every respect.",
      "The new technique uses the same amount of water as traditional methods."
    ],
    "why": "But introduces the trade-off."
  },
  {
    "word": "decline",
    "distractors": [
      "増加",
      "安定",
      "回復"
    ],
    "sentence": "A decline in total sales concealed a small increase in online purchases.",
    "options": [
      "Overall sales fell even though online purchases rose slightly.",
      "Online purchases fell because total sales increased.",
      "Total sales and online purchases rose at the same rate.",
      "Online purchases remained unchanged while overall sales fell."
    ],
    "why": "A total decline can conceal growth in one category."
  },
  {
    "word": "derive",
    "distractors": [
      "供給する",
      "失う",
      "無関係である"
    ],
    "sentence": "The organisation derives most of its income from membership fees, although donations remain important.",
    "options": [
      "Membership fees provide most income, while donations also matter.",
      "Donations account for most income and fees are insignificant.",
      "Membership fees are the organisation's only source of income.",
      "The organisation pays most income to its members."
    ],
    "why": "Most is not all; the source is membership fees."
  },
  {
    "word": "discrete",
    "distractors": [
      "連続してつながった",
      "同一の",
      "重複して区別できない"
    ],
    "sentence": "The researchers divided the sample into three discrete groups before comparing their responses.",
    "options": [
      "The sample was separated into three distinct groups for comparison.",
      "The researchers combined three groups into one without comparison.",
      "The three groups were treated as indistinguishable.",
      "Responses were compared before groups were created."
    ],
    "why": "Discrete means separate and distinct."
  },
  {
    "word": "domestic",
    "distractors": [
      "海外の",
      "国際間の",
      "輸出専用の"
    ],
    "sentence": "Domestic tourism rose as international arrivals declined, but total visitor numbers still fell.",
    "options": [
      "Travel within the country increased while overall visitor numbers decreased.",
      "International arrivals increased enough to raise overall visitor numbers.",
      "Domestic and international visitor numbers both rose.",
      "Domestic travel fell, causing international arrivals to decline."
    ],
    "why": "A rise in one category does not imply a rise in the total."
  },
  {
    "word": "duration",
    "distractors": [
      "頻度",
      "開始時点",
      "終了時点"
    ],
    "sentence": "The duration of each lesson was shortened, but the number of weekly lessons remained unchanged.",
    "options": [
      "Lessons became shorter without a change in how often they occurred.",
      "Weekly lessons became less frequent but remained the same length.",
      "Both the length and number of lessons increased.",
      "The number of lessons fell because each lesson became longer."
    ],
    "why": "Duration is length of time, not frequency."
  },
  {
    "word": "eliminate",
    "distractors": [
      "軽減するだけ",
      "一時的に延期する",
      "別の場所に移す"
    ],
    "sentence": "The treatment reduces symptoms but does not eliminate the underlying condition.",
    "options": [
      "The treatment eases symptoms without removing their underlying cause.",
      "The treatment cures the condition completely.",
      "The treatment removes the condition but leaves all symptoms unchanged.",
      "The treatment worsens symptoms while curing the condition."
    ],
    "why": "Reduce is weaker than eliminate."
  },
  {
    "word": "empirical",
    "distractors": [
      "理論だけに基づく",
      "直感に基づく",
      "伝聞だけに基づく"
    ],
    "sentence": "The model is theoretically plausible, but empirical evidence is needed to establish its accuracy.",
    "options": [
      "The model seems reasonable but needs testing against real observations.",
      "Theoretical plausibility proves the model is accurate.",
      "Empirical evidence is unnecessary when a model sounds reasonable.",
      "The model has been disproved by direct observation."
    ],
    "why": "Theoretical plausibility is not empirical confirmation."
  },
  {
    "word": "enhance",
    "distractors": [
      "損なう",
      "現状のまま維持する",
      "完全に置き換える"
    ],
    "sentence": "The training may enhance staff performance, although its effectiveness has not yet been measured.",
    "options": [
      "Training might improve performance, but evidence of its effect is still lacking.",
      "Training has already been proven to improve every worker's performance.",
      "Training is known to harm staff performance.",
      "Training cannot improve performance until it is measured."
    ],
    "why": "May indicates possibility; not yet measured limits certainty."
  },
  {
    "word": "equivalent",
    "distractors": [
      "わずかに似ている",
      "一方が明らかに優れている",
      "無関係な"
    ],
    "sentence": "The two qualifications are equivalent for admission purposes, although their course content differs.",
    "options": [
      "Both qualifications are accepted equally for admission despite different content.",
      "Both qualifications have identical content in every respect.",
      "Only one qualification is accepted for admission.",
      "Different content prevents the qualifications from being equivalent for admission."
    ],
    "why": "Equivalence is limited to admission purposes."
  },
  {
    "word": "exhibit",
    "distractors": [
      "隠す",
      "否定する",
      "消滅させる"
    ],
    "sentence": "The samples exhibited similar patterns initially, but their behaviour diverged over time.",
    "options": [
      "The samples showed similar behaviour at first and became different later.",
      "The samples behaved differently initially and became identical later.",
      "The samples showed identical behaviour throughout.",
      "The researchers concealed the samples' behaviour."
    ],
    "why": "Initially and over time establish the change."
  },
  {
    "word": "explicit",
    "distractors": [
      "暗示的な",
      "曖昧な",
      "省略された"
    ],
    "sentence": "The rules gave explicit instructions for emergencies but left routine decisions to individual staff.",
    "options": [
      "Emergency procedures were clearly stated, while ordinary decisions were delegated.",
      "Staff were given clear instructions for every routine decision.",
      "Emergency procedures were deliberately left unclear.",
      "Staff were forbidden to make any decisions."
    ],
    "why": "But contrasts explicit emergency rules with routine discretion."
  },
  {
    "word": "fluctuate",
    "distractors": [
      "一定に保たれる",
      "一方向にだけ増える",
      "完全に停止する"
    ],
    "sentence": "Although monthly demand fluctuated considerably, annual demand remained broadly stable.",
    "options": [
      "Demand varied between months, while the yearly total changed little.",
      "Demand increased steadily each month and year.",
      "Monthly demand stayed constant while yearly demand varied.",
      "Annual demand fell sharply because monthly demand varied."
    ],
    "why": "Monthly variability and annual stability can coexist."
  },
  {
    "word": "fundamental",
    "distractors": [
      "付随的な",
      "一時的な",
      "表面的な"
    ],
    "sentence": "Trust is fundamental to the partnership, whereas the precise meeting schedule is negotiable.",
    "options": [
      "Trust is essential, while meeting arrangements can be adjusted.",
      "Meeting times are essential but trust is optional.",
      "Both trust and meeting times are equally negotiable.",
      "The partnership can function without either trust or meetings."
    ],
    "why": "Whereas contrasts a core requirement with a flexible detail."
  },
  {
    "word": "generate",
    "distractors": [
      "消費する",
      "抑制する",
      "取り除く"
    ],
    "sentence": "The scheme could generate new jobs, but some existing roles might disappear.",
    "options": [
      "The scheme may create employment while causing some jobs to be lost.",
      "The scheme guarantees that no existing job will disappear.",
      "The scheme can only eliminate employment.",
      "All newly created jobs will replace existing ones exactly."
    ],
    "why": "Could and might both express possibility."
  },
  {
    "word": "hypothesis",
    "distractors": [
      "確定した事実",
      "最終的な結論",
      "測定結果"
    ],
    "sentence": "The hypothesis was consistent with the first experiment, but further tests were required.",
    "options": [
      "Initial results supported the proposed explanation without proving it conclusively.",
      "The first experiment established the hypothesis as unquestionable fact.",
      "Further tests were unnecessary because the hypothesis was rejected.",
      "The hypothesis was formulated only after every experiment was complete."
    ],
    "why": "Consistency with data does not prove a hypothesis."
  },
  {
    "word": "infrastructure",
    "distractors": [
      "短期的な個人消費",
      "企業の売上高",
      "自然資源そのもの"
    ],
    "sentence": "Without reliable infrastructure, firms may struggle to deliver goods even when consumer demand is high.",
    "options": [
      "Weak basic systems can hinder deliveries despite strong demand.",
      "High demand guarantees reliable delivery regardless of infrastructure.",
      "Firms struggle only because consumers do not want goods.",
      "Infrastructure becomes unnecessary when demand increases."
    ],
    "why": "Even when contrasts demand with delivery capacity."
  },
  {
    "word": "intervene",
    "distractors": [
      "状況を放置する",
      "単に記録する",
      "関与を避ける"
    ],
    "sentence": "The regulator chose to intervene only when voluntary measures failed.",
    "options": [
      "The regulator became involved after voluntary measures proved insufficient.",
      "The regulator intervened before any voluntary measures were attempted.",
      "The regulator refused to act when voluntary measures failed.",
      "Voluntary measures failed because the regulator never permitted them."
    ],
    "why": "Only when identifies the condition for intervention."
  },
  {
    "word": "isolate",
    "distractors": [
      "結合する",
      "混同する",
      "全体に拡散する"
    ],
    "sentence": "Researchers attempted to isolate the effect of temperature by keeping other conditions constant.",
    "options": [
      "Researchers kept other factors unchanged to examine temperature separately.",
      "Researchers changed all factors simultaneously to measure their combined effect.",
      "Researchers removed temperature from the experiment entirely.",
      "Researchers assumed other factors caused the effect without testing temperature."
    ],
    "why": "Holding other conditions constant helps isolate one variable."
  },
  {
    "word": "justify",
    "distractors": [
      "否定する",
      "隠す",
      "単に説明なく主張する"
    ],
    "sentence": "The projected savings were insufficient to justify the substantial initial expense.",
    "options": [
      "Expected savings were not large enough to make the initial cost reasonable.",
      "The initial expense was justified by guaranteed savings.",
      "The project had no initial expense despite expected savings.",
      "The savings were considered excessive compared with the investment."
    ],
    "why": "Insufficient to justify indicates inadequate grounds."
  },
  {
    "word": "modify",
    "distractors": [
      "完全に廃棄する",
      "そのまま維持する",
      "新規に作成する"
    ],
    "sentence": "The engineers modified the design in response to feedback rather than replacing it entirely.",
    "options": [
      "The design was adjusted after feedback without being completely replaced.",
      "The design was discarded and rebuilt from the beginning.",
      "The engineers kept the design unchanged despite feedback.",
      "Feedback was collected after the final design was abandoned."
    ],
    "why": "Modification differs from complete replacement."
  },
  {
    "word": "monitor",
    "distractors": [
      "一度だけ確認する",
      "無視する",
      "事前に予測するだけ"
    ],
    "sentence": "The team will monitor water quality throughout the year to identify seasonal changes.",
    "options": [
      "The team will check water quality repeatedly across the year.",
      "The team will test water quality once at the end of the year.",
      "The team will estimate seasonal changes without collecting data.",
      "The team will deliberately change water quality each season."
    ],
    "why": "Throughout the year indicates ongoing observation."
  },
  {
    "word": "nonetheless",
    "distractors": [
      "したがって",
      "その結果",
      "例えば"
    ],
    "sentence": "The pilot scheme was costly; nonetheless, the researchers recommended continuing it on a smaller scale.",
    "options": [
      "Despite the cost, researchers supported continuing a reduced version.",
      "Because the scheme was costly, researchers recommended ending it entirely.",
      "The scheme was cheap, so researchers recommended expanding it.",
      "Researchers recommended continuing it at exactly the same scale."
    ],
    "why": "Nonetheless introduces a contrast with the cost."
  }
];
