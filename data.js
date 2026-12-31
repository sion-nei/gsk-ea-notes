// Structured data synced with Notion "GSK EA Notes" + 2026 GSK PDF page references
window.GSK_DATA = [
  {
    id: "nautical-terms",
    title: "Nautical Terms",
    shortTitle: "Nautical Terms",
    topics: [
      {
        title: "Reserve Buoyancy",
        zhTitle: "儲備浮力",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Reserve Buoyancy is the <mark>volume of the enclosed spaces above the waterline of a respective load-line</mark>. It is a key factor in determining a ship’s <mark>seaworthiness</mark>. <mark>Minimum freeboards</mark> are assigned to ensure there is enough reserve buoyancy at all times.",
                zh: "儲備浮力是指相對於其載重線，位於水線以上封閉空間的體積。它是決定船舶適航性的關鍵因素。分配最小乾舷是為了確保船舶在任何時候都有足夠的儲備浮力。",
                explain: "船身露出水面且完全封閉水密的空間越大，遇到大浪或船艙局部進水時，就能提供額外浮力防止沉沒。法定最小乾舷（Minimum Freeboard）就是為了守住這層安全空間。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 7"
              }
            ]
          }
        ]
      },
      {
        title: "Load Lines (Plimsoll Mark)",
        zhTitle: "載重線／普林索爾標誌",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Load lines marked <mark>amidships</mark> on both sides of a merchant ship to indicate the <mark>greatest depth to which the ship may be safely loaded</mark> under different water densities, seasons, and zones in accordance with international regulations.",
                zh: "載重線標示於商船兩舷的船舯位置，用以指示船舶在國際法規下，於不同海水密度、季節及航區中可安全裝載的最大深度。",
                explain: "海水越暖或越淡，浮力越小，船會吃水更深；冬季或北大西洋風浪大，需要留更多乾舷。載重線確保船舶不會超載，並保持足夠儲備浮力。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              }
            ]
          },
          {
            type: "image",
            src: "assets/load_line.png",
            alt: "Load Line Disc and Load Lines (Plimsoll Mark)",
            caption: "Load Line Disc & Marks（點擊下方每一行查看直譯與解釋）"
          },
          {
            type: "list",
            items: [
              {
                en: "<b>TF</b> = Tropical Fresh Water",
                zh: "TF ＝ 熱帶淡水載重線",
                explain: "熱帶淡水密度最低（浮力最小），因此允許吃水線畫在最高位置；船駛入海水後會自動浮起。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>F</b> = Fresh Water",
                zh: "F ＝ 淡水載重線",
                explain: "夏季淡水港口的載重上限，比夏季海水線（S）高出一個淡水寬限量（FWA）。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>T</b> = Tropical (熱帶)",
                zh: "T ＝ 熱帶海水載重線",
                explain: "熱帶海區天氣相對穩定，允許載得比夏季線（S）略深一點。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>S</b> = Summer",
                zh: "S ＝ 夏季載重線",
                explain: "最基準的載重線，與載重線圓盤（Plimsoll Disc）的水平中心線齊平。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>W</b> = Winter",
                zh: "W ＝ 冬季載重線",
                explain: "冬季風浪較大，必須少載一點以預留更大乾舷及儲備浮力。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>WNA</b> = Winter North Atlantic",
                zh: "WNA ＝ 冬季北大西洋載重線",
                explain: "北大西洋冬季海況最惡劣，因此位於最底層，要求最多乾舷（適用於船長 ≤ 100 m 船舶）。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>L</b> = Timber (木材)",
                zh: "L ＝ 木材載重線（Lumber）",
                explain: "專為甲板載運木材的船舶而設；甲板木材本身能提供額外浮力，因此線位略高。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              },
              {
                en: "<b>“NV”</b> (e.g. DNV, LR, ABS) = <mark>Classification Society</mark> (船級社 / assigning authority)",
                zh: "「NV」（如 DNV、LR、ABS）＝ 船級社（核定載重線的授權機構）",
                explain: "圓盤左右兩側的英文字母代表負責檢驗及勘劃載重線的船級社，例如 LR = Lloyd's Register、NV = Det Norske Veritas、AB = American Bureau of Shipping。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 27"
              }
            ]
          }
        ]
      },
      {
        title: "Tonnage Measurements",
        zhTitle: "噸位量度（2026 新版）",
        blocks: [
          { type: "subheading", text: "Basic Units" },
          {
            type: "list",
            items: [
              {
                en: "<b>Weight</b>: Expressed in <mark>metric tonnes (t)</mark> (1 tonne = 1,000 kg), used for Displacement, Lightweight, and Deadweight.",
                zh: "重量：以公噸（metric tonnes, t）表示（1 公噸 ＝ 1,000 公斤），用於排水量、空船重量及載重量。",
                explain: "考試必分清：凡是與「有多重」相關的指標（Displacement、Lightweight、Deadweight）一律用重量單位公噸（tonne）。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              },
              {
                en: "<b>Volume-based Tonnage</b>: <mark>GT and NT are dimensionless numbers (no units)</mark>. <i>(Traditionally, 1 Register Ton = 100 ft³ ≈ 2.83 m³.)</i>",
                zh: "容積類噸位：總噸位（GT）與淨噸位（NT）均為無單位數值。（傳統上，1 登記噸等於 100 立方呎，約 2.83 立方米。）",
                explain: "2026 新版講義已採用 1969 年國際公約標準：GT 與 NT 是由船體容積透過公式算出的「無單位數字」，不再以 tonnes 或 register tons 表達。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · pp. 28–29"
              }
            ]
          },
          { type: "subheading", text: "Displacement (排水量)" },
          {
            type: "callout",
            items: [
              {
                en: "Displacement is <mark>the weight of water displaced by a floating ship</mark>, equal to the total weight of the ship and everything on board (<mark>cargo, fuel, water, stores, and crew</mark>).",
                zh: "排水量是浮船所排開的水之重量，等於船舶本身連同船上一切物品（貨物、燃油、淡水、物料及船員）的總重量。",
                explain: "依據阿基米德原理，船排開多少重量的水，整艘船現在就有多重。因此排水量 ＝ 船目前的實際總重量。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Expressed in <b>metric tonnes (t)</b> and varies with <mark>draught and water density</mark>.",
                zh: "以公噸（t）表示，並隨吃水及水的密度而變化。",
                explain: "裝卸貨會改變吃水（draught），進入淡水或海水會改變水密度（density），兩者都會影響排水量。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              }
            ]
          },
          { type: "subheading", text: "Lightweight (空船重量)" },
          {
            type: "callout",
            items: [
              {
                en: "Lightweight is the weight of the ship <mark>without</mark> cargo, fuel, lubricating oil, ballast water, fresh water, feed water, consumable stores, passengers, crew and their effects, <mark>but including liquids in piping</mark>.",
                zh: "空船重量是指船舶在不載貨物、燃油、滑油、壓載水、淡水、鍋爐給水、消耗性物料、旅客、船員及其行李物品時的重量，但包括管路系統內的液體。",
                explain: "即「空船淨重」（船體＋主機＋固定設備）。最後一句「包括管路內的液體（liquids in piping）」是經典考點，千萬別漏背。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              }
            ]
          },
          { type: "subheading", text: "Deadweight / DWT (載重量)" },
          {
            type: "callout",
            items: [
              {
                en: "Deadweight is the <mark>total weight a ship can carry</mark>, including cargo, fuel, ballast water, fresh water, stores, passengers, crew and their effects.",
                zh: "載重量是指船舶能夠承載的總重量，包括貨物、燃油、壓載水、淡水、物料、旅客、船員及其行李物品。",
                explain: "注意 DWT 不是只有貨物，而是船上所有「可變動的載重」（貨、油、水、壓載水、人、物料）加起來的總重量。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Formula: <mark>Deadweight = Loaded Displacement − Lightweight</mark> (in metric tonnes).",
                zh: "公式：載重量 ＝ 滿載排水量 − 空船重量（單位為公噸）。",
                explain: "整艘船裝滿時的總重量，減去空船本身的重量，剩下的就是這艘船載得起的重量（DWT）。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 28"
              }
            ]
          },
          { type: "subheading", text: "Gross Tonnage / GT (總噸位)" },
          {
            type: "callout",
            items: [
              {
                en: "Gross Tonnage is a <mark>dimensionless number</mark> calculated from the <mark>total moulded volume of all enclosed spaces</mark> of a ship under the <mark>1969 Tonnage Convention</mark>.",
                zh: "總噸位是依據《1969 年國際船舶噸位丈量公約》，由船舶所有封閉空間的總型容積計算而成的無單位數值。",
                explain: "GT 代表「整艘船有多大」。按照 1969 公約，全船所有封閉空間都要計入（不再豁免駕駛室或海圖室），結果沒有單位。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 29"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Used for <b>ship registration, safety regulations, manning requirements</b>, and certain port dues.",
                zh: "用於船舶註冊、安全法規適用範圍、船員配員要求及部分港口費用。",
                explain: "GT 決定「船要遵守什麼國際規則、需要配多少船員」。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 29"
              }
            ]
          },
          { type: "subheading", text: "Net Tonnage / NT (淨噸位)" },
          {
            type: "callout",
            items: [
              {
                en: "Net Tonnage is a <mark>dimensionless number</mark> representing the <mark>useful or earning capacity</mark> of a ship, calculated <mark>independently</mark> mainly from the <mark>moulded volume of cargo spaces</mark> (with draught, depth, and passenger capacity) under the 1969 Tonnage Convention.",
                zh: "淨噸位是代表船舶有效或營利能力的無單位數值，依據《1969 年國際船舶噸位丈量公約》，主要根據貨艙型容積（並考慮吃水、船深及載客量）獨立計算得出。",
                explain: "NT 代表「船上能賺錢的空間有多大」。2026 新版講義特別強調：NT 是獨立由公式計算，而不是從 GT 直接減出來。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 29"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Used for assessing <b>port dues and other maritime charges</b>. <i>(Not expressed in tonnes or register tons.)</i>",
                zh: "用於評定港口費及其他海事收費。（不以公噸或登記噸表示。）",
                explain: "港口費、運河費和燈標稅常以 NT 作為收費基準。",
                ref: "01_Nautical_Terminology_Notes_2026.pdf · p. 29"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "watchkeeping",
    title: "Watchkeeping (OOW)",
    shortTitle: "Watchkeeping",
    topics: [
      {
        title: "Duties of the Officer of the Watch (OOW)",
        zhTitle: "值班駕駛員職責",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Acts as the <mark>Master's representative</mark>; main duty at all times is <mark>safe navigation</mark>.",
                zh: "作為船長的代表，在任何時候的首要職責都是確保船舶安全航行。",
                explain: "船長不在駕駛台時，當值駕駛員（OOW）代表船長指揮；安全航行永遠優先於文書或其他雜務。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "Follow <mark>COLREGs</mark> at all times.",
                zh: "在任何時候都必須遵守《國際海上避碰規則》（COLREGs）。",
                explain: "COLREGs 是海上的交通規則，規範讓路責任、航行燈號、號型及聲號。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "Keep a proper <mark>lookout</mark> at all times.",
                zh: "在任何時候都必須保持適當的瞭望。",
                explain: "依據 COLREGs 第 5 條，瞭望不只用眼睛看，還包括聽覺以及雷達、AIS、ECDIS 等所有可用設備。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "Do not hesitate to use the <mark>engines</mark> when needed.",
                zh: "有需要時，切勿猶豫使用主機。",
                explain: "主機歸值班員調配；為了避險，該減速、停車甚至倒車就要果斷操作，不要怕麻煩機艙或延誤船期。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "Know the ship's <mark>handling and stopping distance</mark>, and remember other ships are different.",
                zh: "熟悉本船的操縱特性及停船距離，並謹記其他船舶的特性各有不同。",
                explain: "大船煞停距離很長，轉彎需要空間；既要掌握自己船的性能，也不能假設他船能像你一樣輕易停下或轉彎。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "Do not hesitate to use <mark>sound signals</mark> as required by COLREGs.",
                zh: "按照《國際海上避碰規則》的要求，切勿猶豫使用聲號。",
                explain: "遇霧、轉向、倒車或懷疑他船未察覺時，應果斷鳴放汽笛或霧號提醒對方。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              },
              {
                en: "<mark>When in doubt, call the Master immediately</mark> and take necessary action before he arrives.",
                zh: "一旦有任何疑問，必須立即通知船長，並在船長到達前採取必要行動。",
                explain: "切忌不好意思叫船長，也絕不可在等船長趕到駕駛台期間什麼都不做。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 34 (p. 88)"
              }
            ]
          }
        ]
      },
      {
        title: "Calling the Master",
        zhTitle: "必須立即通知船長的情況",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "<mark>Restricted visibility</mark> is met or expected.",
                zh: "遇到或預期出現能見度受限的情況。",
                explain: "例如突然起霧、暴雨、大雪或濃煙，必須改靠雷達與霧號航行，碰撞風險劇增。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<mark>Traffic</mark> or other ships' movements cause concern.",
                zh: "交通狀況或其他船舶的動向令人擔憂。",
                explain: "例如進入繁忙水道、漁船群，或有他船不按避碰規則行駛時。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "Hard to <mark>keep on course</mark>.",
                zh: "難以保持預定航向。",
                explain: "強風、強流、淺水或操舵系統異常導致船頭不斷偏航時，隨時可能偏離航道。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<mark>Miss expected</mark> land, marks, or water depth (<mark>soundings</mark>) on time.",
                zh: "到了預計時間卻未能見到陸地、航標，或未能測得預期水深。",
                explain: "「該見不見」代表船舶可能已經偏離計劃航線或船位定位出錯。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<mark>Unexpectedly see</mark> land, marks, or a <mark>change in water depth (soundings)</mark>.",
                zh: "意外見到陸地、航標，或水深出現突變。",
                explain: "「不該見卻見」或水深突然變淺是最直接的擱淺警號，必須立刻叫船長並準備避險。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<mark>Breakdown of engines, steering gear, or key navigation / radio equipment</mark>.",
                zh: "主機、舵機，或任何重要助航／無線電設備發生故障。",
                explain: "失去動力、失去轉向或助航儀器／GMDSS 失靈都屬於重大航行風險（老師在 p. 36 特別標黃了 radio equipment）。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<mark>Heavy weather</mark> with any doubt of <mark>weather damage</mark>.",
                zh: "在惡劣天氣下，對可能造成天氣損害有任何懷疑。",
                explain: "狂風巨浪可能導致甲板上浪、貨櫃移位或船體受損，需由船長決定減速或改航避風。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "Meet any <mark>danger to navigation</mark>, such as ice or floating wrecks.",
                zh: "遇到任何航行危險物，例如浮冰或漂流殘骸（廢船）。",
                explain: "撞上浮冰或大型漂流廢船（derelicts）會直接損毀船體進水，需由船長指揮繞行並通報安全警告。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "Any other <mark>emergency or whenever in doubt</mark>.",
                zh: "任何其他緊急情況，或值班員有任何懷疑的時候。",
                explain: "萬能兜底條款（如火警、走錨、人員落水、或直覺覺得不安全）。海事鐵律：寧可白叫一次，也絕不延誤。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              },
              {
                en: "<b>Immediate Action</b>: Even after calling the Master, <mark>take immediate action</mark> for ship safety if needed.",
                zh: "即時行動原則：即使已通知船長，如有需要，仍須立即採取確保船舶安全的行動。",
                explain: "叫船長不能當成「停手等待」的理由；在船長抵達駕駛台之前，OOW 必須果斷轉向或減速避險。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 36 (p. 90)"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "anchor",
    title: "Anchor",
    shortTitle: "Anchor",
    topics: [
      {
        title: "Windlass",
        zhTitle: "起錨機",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Windlass is a machine used for <mark>hoisting and lowering the anchor</mark>.",
                zh: "起錨機是用於絞起及放下船錨的機械裝置。",
                explain: "安裝在船艏甲板（forecastle deck），透過錨鏈輪（gypsy）驅動錨鏈進行起錨與拋錨作業。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 8 (p. 73) & p. 22"
              }
            ]
          },
          {
            type: "image",
            src: "assets/windlass.png",
            alt: "Windlass diagram",
            caption: "Windlass 結構圖（1. 馬達、2. 絞纜筒、3. 錨鏈輪 Gypsy、4. 煞車手柄、5. 離合器手柄、6. 錨鏈管）"
          },
          {
            type: "list",
            items: [
              {
                en: "When at anchor, the tooth-like <mark>gypsy wheel</mark> and the <mark>braking lining</mark> hold the gross weight of the anchor and chain cables.",
                zh: "船舶錨泊時，齒狀的錨鏈輪（gypsy wheel）與煞車皮（braking lining）共同承受船錨及錨鏈的總重量。",
                explain: "這是 2026 講義 p. 22 特別加上的考點：煞車皮配合咬住鏈環的齒狀錨鏈輪，一起支撐錨和整條鏈的重量。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 22"
              }
            ]
          }
        ]
      },
      {
        title: "Bitter-end",
        zhTitle: "錨鏈末端",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Bitter-end is the <mark>inboard end</mark> of the anchor cable inside the chain locker (which is normally self-stowing).",
                zh: "錨鏈末端是指位於錨鏈艙（通常為自動收鏈式）內最裡面的錨鏈端點。",
                explain: "一條錨鏈外端接船錨，最裡面收在船艙（chain locker）的那一端就叫 Bitter-end。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 8 (p. 73)"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "<b>How it is secured</b>: Led through an opening in the chain locker bulkhead and secured by a <mark>clench pin or quick-release pin</mark>.",
                zh: "固定方式：穿過錨鏈艙艙壁上的開口，並以鎖銷（clench pin）或快拆銷（quick-release pin）固定。",
                explain: "錨鏈末端不是焊死的，而是用鎖銷扣住，確保平時牢固、緊急時又可以鬆脫。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 8 (p. 73)"
              },
              {
                en: "<b>Safety pin</b>: Fitted to prevent the quick-release pin from <mark>slipping out accidentally</mark>.",
                zh: "安全銷：加裝安全銷以防止快拆銷意外滑脫。",
                explain: "避免平時拋錨劇烈震動時快拆銷自己鬆掉，導致整條錨鏈掉進海裡。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 8 (p. 73)"
              },
              {
                en: "<b>Emergency use</b>: The quick-release arrangement allows the anchor cable to be <mark>slipped completely</mark> — ideally from <mark>outside the chain locker</mark> (without entering the locker).",
                zh: "緊急用途：快拆裝置可在緊急情況下將整條錨鏈完全鬆脫棄置——理想情況下應於錨鏈艙外部操作（無須人員進入艙內）。",
                explain: "遇火警、迫近碰撞等急須棄錨開船時使用。錨鏈艙屬密閉空間，從外部鬆脫（slip the cable）最安全。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 8 (p. 73)"
              }
            ]
          }
        ]
      },
      {
        title: "Marking the Anchor Chain",
        zhTitle: "錨鏈標記",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "One shackle (one shot) of anchor chain is <mark>15 fathoms (27.5 metres)</mark> long, joined together by a <mark>red detachable link (kenter / lugless joining shackle)</mark>.",
                zh: "一節錨鏈（one shackle / one shot）長 15 英尋（27.5 米），各節之間以紅色可拆卸鏈環（肯特卸扣／無檔連接卸扣）連接。",
                explain: "標準每節錨鏈固定為 27.5 米（15 × 1.83 m），接駁處的紅色連接環（Kenter shackle）讓船員能一眼看到放出了幾節鏈。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 2, p. 4 & p. 14"
              },
              {
                en: "At the <b>one-shackle (27.5 m) mark</b>, <mark>one link on each side</mark> of the red detachable link is painted <mark>white</mark>, and <mark>one turn of seizing wire</mark> is wrapped securely around each stud.",
                zh: "在第一節（27.5 米）標記處，紅色可拆卸鏈環兩側各有一節鏈環塗上白色油漆，並在每個橫檔（stud）上牢固纏繞一圈捆綁鐵線。",
                explain: "白天看白漆鏈環數，晚上或泥污覆蓋時則靠手摸鐵線圈數來辨別放到第幾節（第 2 節兩側各 2 節塗白＋纏 2 圈，以此類推）。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 14"
              }
            ]
          }
        ]
      },
      {
        title: "Holding Pull of an Anchor",
        zhTitle: "錨的抓力",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "Let go the anchor <mark>in line with the strongest wind, current, or tidal stream</mark>, avoiding beam wind or beam seas.",
                zh: "應順著最強的風、洋流或潮流方向拋錨，避免受橫風或橫浪影響。",
                explain: "讓船身與錨鏈成一直線受力，抓地最穩；若受橫向風浪斜扯，錨極易鬆脫走錨。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74), p. 11 & pp. 14–15"
              },
              {
                en: "Pay out enough cable so part rests on the seabed to keep the pull <mark>horizontal</mark> and act as a <mark>spring</mark> to absorb shocks.",
                zh: "放出足夠長度的錨鏈，使部分錨鏈平臥於海床上以保持水平拉力，並像彈簧一樣吸收突發衝擊力。",
                explain: "水中懸垂的沉重鐵鏈會形成弧線（catenary），大風浪猛扯船身時靠鏈重先緩衝卸力，防止直接扯脫船錨。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 15"
              },
              {
                en: "Holding pull drops as the upward pull angle increases: <mark>5° gives 80%, 10° gives 60%, and 15° gives 40%</mark>.",
                zh: "隨著向上拉角增大，錨的抓力迅速下降：5° 時為 80%、10° 時為 60%、15° 時只剩 40%。",
                explain: "像拔帳篷地釘一樣，0° 平拉有 100% 抓力，向上角度每多 5°，抓力就少 20%。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · pp. 9–10 (pp. 74–75)"
              }
            ]
          }
        ]
      },
      {
        title: "How an Anchor Holds in the Sea Bottom",
        zhTitle: "錨在海底抓底的過程",
        blocks: [
          {
            type: "ordered",
            items: [
              {
                en: "The anchor hits the seabed and <mark>lies flat</mark> on the bottom.",
                zh: "船錨觸及海床後平放於海底。",
                explain: "拋錨後錨冠（crown）先著地，整個錨順勢平躺在海底表面。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 15"
              },
              {
                en: "As the ship moves astern, the cable <mark>drags the anchor</mark> along the seabed.",
                zh: "當船舶向後移動時，錨鏈的拉力將船錨沿著海床拖行。",
                explain: "船退後（或受風流推後）拉緊錨鏈，使錨開始在海床上滑動並接觸底質。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 15"
              },
              {
                en: "The <mark>tripping palms</mark> tilt the <mark>flukes</mark> down to <mark>dig into the seabed</mark>.",
                zh: "絆腳掌（tripping palms）使錨爪（flukes）向下傾斜，從而開始挖入海床。",
                explain: "絆腳掌摩擦海床後把錨爪扳向下方，讓尖銳的錨爪咬進泥沙裡。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & pp. 15–16"
              },
              {
                en: "Further dragging <mark>beds the anchor completely</mark> until it holds firmly.",
                zh: "繼續拖行一段距離後，船錨完全埋入海床，直至穩固抓住海底。",
                explain: "隨著錨爪越鑽越深、海床阻力增加，船錨最終完全埋入並建立穩固持力。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & pp. 15–16"
              },
              {
                en: "Keep the cable pull <mark>horizontal</mark> to maintain its hold.",
                zh: "保持錨鏈的拉力呈水平狀態，以維持其抓底能力。",
                explain: "只有水平拉力才能讓錨爪持續深埋；若變成向上拉，錨爪就會被撬出來（這正是起錨的原理）。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 16"
              }
            ]
          }
        ]
      },
      {
        title: "Conditions that May Cause an “Anchor to Drag”",
        zhTitle: "導致走錨的原因",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "The ship rides at a <mark>large angle</mark> to the cable, or suffers <mark>beam wind or beam seas</mark>.",
                zh: "船舶與錨鏈成較大角度停泊，或受到橫風、橫浪衝擊。",
                explain: "橫向力會從側面拉扯船錨，令錨在海床上側滑或鬆脫。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 16"
              },
              {
                en: "<mark>Strong wind, strong current, tidal stream, or heavy seas</mark> exceed the anchor's holding power.",
                zh: "強風、強洋流、強潮流或惡劣海況產生的外力超過錨的抓力。",
                explain: "自然外力大過錨與海床之間的最大摩擦力，船就會拖著錨一起漂移。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · pp. 16–17"
              },
              {
                en: "<mark>Poor holding ground</mark> (soft mud, soft sand, shell, or rock) prevents proper grip.",
                zh: "海床底質不良（如軟泥、鬆沙、貝殼或岩石），使錨無法有效抓牢。",
                explain: "軟泥與貝殼太滑抓不住，岩石則太硬插不進去；最佳底質是黏土（clay）、硬泥（heavy mud）或緊實沙底。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 17"
              },
              {
                en: "<mark>Insufficient scope</mark> of cable is paid out, causing an upward pull on the anchor.",
                zh: "放出的錨鏈長度不足，導致對船錨產生向上的拉力。",
                explain: "鏈太短時錨鏈無法平躺海底，拉角變大、抓力大跌，船錨極易被扯出。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 17"
              },
              {
                en: "The anchor is <mark>fouled</mark>, <mark>not properly bedded</mark>, or loosened by <mark>excessive yawing or tidal changes</mark>.",
                zh: "船錨纏鏈（fouled）、未能妥善埋入海床，或因船舶劇烈偏蕩（yawing）及潮位變化而鬆動。",
                explain: "錨鏈纏住錨爪（fouled anchor）會令錨爪張不開；潮水大幅漲退亦會改變錨鏈張力與拉角。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 17"
              }
            ]
          }
        ]
      },
      {
        title: "Factors for Considering the Amount (Scope) of Cable to be Laid Out",
        zhTitle: "決定出鏈長度的 6 大因素",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "<mark>Water depth</mark>: Deeper water needs more cable (usually <b>5 to 7 times the depth</b>).",
                zh: "水深：水越深，所需錨鏈越長（通常為水深的 5 至 7 倍，一般範圍 3:1 至 7:1）。",
                explain: "水深直接決定要放多少鏈才能讓底部一段平躺海床、保持水平拉力。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              },
              {
                en: "<mark>Length of stay</mark>: Longer stays need more cable for changing weather or tide.",
                zh: "停泊時間：停泊時間越長，越需要多放錨鏈以應對期間可能出現的天氣或潮汐變化。",
                explain: "短暫候潮與停泊數日所承受的天氣變數完全不同。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              },
              {
                en: "<mark>Weather</mark>: Strong winds, currents, tidal streams, and large tidal ranges require longer scope.",
                zh: "天氣：強風、強流、強潮流及大潮差均需要更長的出鏈長度。",
                explain: "風流越強，船身拉力越大，需要更長錨鏈加強彈簧緩衝效應。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              },
              {
                en: "<mark>Nature of the bottom</mark>: Soft mud or shell holds poorly and needs more cable than clay or heavy mud.",
                zh: "海床底質：軟泥或貝殼底抓力較差，比黏土或重泥底需要更長的錨鏈。",
                explain: "底質差時，必須多放鏈來確保拉力完全水平並增加錨鏈與海底的摩擦力。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              },
              {
                en: "<mark>Type and condition</mark>: Anchor and cable design, weight, and wear affect the required scope.",
                zh: "錨與錨鏈的種類及狀況：錨和鏈的設計、重量及磨損程度均會影響所需的出鏈長度。",
                explain: "高抓力錨與普通錨、鐵鏈與鋼絲繩的性能不同；若設備有磨蝕亦需留更大安全餘量。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              },
              {
                en: "<mark>Swinging room and traffic</mark>: Enough sea room is needed to swing safely without hitting nearby ships or hazards.",
                zh: "迴轉空間與附近交通：必須預留足夠水域讓船隨風流擺動，同時避免與鄰近船隻或障礙物碰撞。",
                explain: "鏈放得越長，船繞著錨打轉的半徑（swinging circle）就越大；錨地擁擠或附近有淺灘時會限制出鏈長度。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 9 (p. 74) & p. 18"
              }
            ]
          }
        ]
      },
      {
        title: "Anchoring Let Go Procedure and Safety",
        zhTitle: "拋錨步驟與安全規則",
        blocks: [
          { type: "label", text: "Procedure（拋錨步驟）" },
          {
            type: "ordered",
            items: [
              {
                en: "<b>Prepare</b>: Check weather, depth, seabed, and windlass brake, and set up bridge–forecastle communication.",
                zh: "準備：檢查天氣、水深、海床及起錨機煞車，並建立駕駛台與船艏甲板之間的通訊。",
                explain: "拋錨前須先核實錨地與裝備狀態，並確保駕駛台、船艏錨隊及機艙三方通訊暢通。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 22"
              },
              {
                en: "<b>Approach</b>: Head slowly into the wind or current at <mark>dead slow ahead</mark> while monitoring depth.",
                zh: "接近錨位：以微速前進（dead slow ahead）頂著風或流緩慢駛向錨位，同時監測水深。",
                explain: "頂風頂流進場最容易控制船速與船頭方向，同時用回聲測深儀對照海圖水深。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 23"
              },
              {
                en: "<b>Walk back</b>: Lower the anchor crown to <mark>1 to 1.5 m (1–2 m) above sea level</mark> to prevent dipping into waves, hold it on the brake, and report <i>“Anchor ready for letting go.”</i>",
                zh: "送出備拋（Walk back）：用起錨機將錨緩慢送出錨鏈管，使錨冠保持在海平面以上 1 至 1.5 米（1–2 米）以防觸浪，上緊煞車固定，並向駕駛台報告「錨已準備好拋放」。",
                explain: "錨冠離水面 1–1.5 m 既確保脫離錨鏈管，又防止船在前進時錨誤觸海浪產生巨大阻力，令錨鏈失控急放或損壞起錨機。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · pp. 23–26"
              },
              {
                en: "<b>Let go</b>: On the bridge's order, release the brake and pay out the required scope (<mark>5 to 7 times the depth</mark>).",
                zh: "拋錨出鏈：接到駕駛台指令後，鬆開煞車讓錨落下，並控制速度放出所需長度的錨鏈（水深的 5 至 7 倍）。",
                explain: "邊放鏈邊以煞車控制速度，防止錨鏈過快堆疊在錨上導致纏錨（fouled anchor）。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 23"
              },
              {
                en: "<b>Set and secure</b>: Apply the brake to <mark>snub the cable</mark> so the anchor digs in, confirm position by <b>GPS or radar</b>, report holding, fit the <mark>devil’s claw</mark>, and start <b>anchor watch</b>.",
                zh: "抓底固定：上緊煞車拉住錨鏈（snub the cable）使錨爪挖入海床，以 GPS 或雷達確認沒有走錨後向駕駛台報告已抓牢，裝上止鏈爪（devil's claw），並建立錨泊值班。",
                explain: "裝上 devil's claw（止鏈器）是為了分擔起錨機煞車的長期負荷，並於航海日誌記錄時間、船位與出鏈長度。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · pp. 23–24"
              }
            ]
          },
          { type: "label", text: "Safety — COSWP（安全要點）" },
          {
            type: "list",
            items: [
              {
                en: "A <mark>responsible person</mark> should lead the team and use <mark>clear ship ID</mark> on portable radio.",
                zh: "應由一名負責人主持錨隊，並在使用便攜式無線電時清晰報出船名識別。",
                explain: "港口錨地有很多船同時使用對講機，清晰報出船名可防止誤聽他船指令而誤拋錨。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 13 (COSWP Ch. 25)"
              },
              {
                en: "Wear <mark>safety helmets, safety shoes, and goggles</mark>, and <mark>stand aft of the windlass</mark>.",
                zh: "必須佩戴安全帽、安全鞋及護目鏡，並盡可能站在起錨機後方。",
                explain: "高速出鏈時會飛濺泥沙、鐵鏽粒及碎屑（必考 PPE 三寶）；站在起錨機後方可避開前方受力錨鏈區域。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 13 (COSWP Ch. 25)"
              },
              {
                en: "Check that <mark>no small craft or obstacle</mark> is under the bow before letting go.",
                zh: "拋錨前必須檢查船艏下方沒有小型船隻或障礙物。",
                explain: "大型商船船艏盲區很大，拋錨前必須探頭確認下方水面清空，避免砸中工作艇或漁船。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 13 (COSWP Ch. 25)"
              },
              {
                en: "On very large ships, <mark>walk heavy anchors out all the way</mark> to protect the brake and bitter end.",
                zh: "在超大型船舶上，沉重的船錨應全程以起錨機動力送出（walk out），以保護煞車及錨鏈末端。",
                explain: "超大船的錨和鏈極重，若自由下墜，煞車可能煞不住，連帶把錨鏈末端（bitter end）直接拉斷丟錨。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 13 (COSWP Ch. 25)"
              },
              {
                en: "If the anchor does not run, <mark>do not shake the cable</mark> — re-apply the brake, engage the windlass, and walk it out clear.",
                zh: "若鬆開煞車後船錨沒有下滑，切勿搖動錨鏈——應重新上緊煞車、掛上起錨機離合器，並以動力將錨送出清空後再釋放。",
                explain: "用手或鐵棍搖動卡住的錨鏈極度危險，一旦突然滑脫會瞬間拖傷或擊斃人員（COSWP 必考紅線）。",
                ref: "05_Anchor_and_OOW_Duties_Notes_2026.pdf · p. 13 (COSWP Ch. 25)"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "ship-handling",
    title: "Ship Handling",
    shortTitle: "Ship Handling",
    topics: [
      {
        title: "Transverse Thrust on the Propeller",
        zhTitle: "螺旋槳側推力",
        blocks: [
          {
            type: "callout",
            items: [
              {
                en: "Transverse thrust on the Propeller is a sideways push caused by the spinning propeller because water pressure is higher on the <mark>deeper lower blades</mark> than on the <mark>shallower upper blades</mark> (where air and turbulence mix in).",
                zh: "螺旋槳側推力是由旋轉的螺旋槳所產生的橫向推力，原因是較深處的下葉片承受較高水壓，而較淺處的上葉片因水流湍急及混入空氣而水壓較低。",
                explain: "上下葉片受力不均，令旋轉的螺旋槳像輪子一樣把船尾往旁邊推，造成船身偏航。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 9 & 04_Supp_Transverse_Thrust.pdf · pp. 1–3"
              }
            ]
          },
          { type: "label", text: "Right-handed propeller (clockwise from astern, rudder amidships)" },
          {
            type: "list",
            items: [
              {
                en: "<b>Going ahead</b>: <mark>Stern moves to starboard</mark> and <mark>bow swings to port</mark> (weak; drops as speed increases).",
                zh: "前進時：船尾向右舷移動，船首向左舷擺動（影響較弱，且隨船速增加而減小）。",
                explain: "船剛起步前進時稍明顯，待船速建立、水流順暢後，前進時的側推力影響便會減弱。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 10–12"
              },
              {
                en: "<b>Going astern</b>: <mark>Stern moves to port</mark> and <mark>bow swings to starboard</mark> (<mark>much stronger</mark>).",
                zh: "倒車時：船尾向左舷移動，船首向右舷擺動（力量比前進時強得多）。",
                explain: "倒車時水流向前直接撞擊右舷船尾船殼，把船尾大力推向左舷；這也是狹窄水域做 U-turn 一定要向右舷轉的原因。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 10–11, 13 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 5"
              },
              {
                en: "For a <b>left-handed propeller</b>, the directions are reversed.",
                zh: "對於左旋螺旋槳，上述所有方向均相反。",
                explain: "左旋槳前進時船首向右擺、倒車時船首向左擺。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 10"
              }
            ]
          }
        ]
      },
      {
        title: "Turning Circle & IMO Turning Standards",
        zhTitle: "迴轉圈與 IMO 試航轉彎標準",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "The circular path a ship makes in a 360° turn. Under <mark>IMO Res. MSC.137(76)</mark> (ships ≥ 100 m & all chemical/gas tankers):",
                zh: "船舶操舵轉向 360° 時所走的圓形軌跡。根據 IMO 第 MSC.137(76) 號決議（適用於船長 ≥ 100 米的船舶及所有化學品／氣體運輸船）：",
                explain: "新船試航必須通過 IMO 操縱標準測試，以船長 L（ship lengths）作為衡量單位。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 27, 29 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 2"
              }
            ]
          },
          {
            type: "image",
            src: "assets/turning_circle_diagram.svg",
            alt: "Turning Circle Test Diagram",
            caption: "Turning Circle Test（點擊下方表格每一列查看中文直譯與解釋）"
          },
          {
            type: "table",
            memorize: true,
            headers: ["Term", "Meaning", "IMO Limit"],
            rows: [
              {
                cells: ["<mark>Advance</mark>", "Forward distance along original course (to 90° turn)", "<mark>≤ 4.5 L</mark>"],
                en: "Advance: Forward distance along original course (to 90° turn). IMO Limit: ≤ 4.5 L.",
                zh: "縱距（Advance）：從開始轉舵至航向改變 90° 時，船舶沿原航線向前航行的距離。IMO 上限：不得超過 4.5 倍船長。",
                explain: "看圖時找「垂直向前」那條箭頭。代表開始打舵後船還會往前衝多遠才轉過 90°。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 29 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 2"
              },
              {
                cells: ["<mark>Transfer</mark>", "Sideways distance from original track at <b>90°</b>", "—"],
                en: "Transfer: Sideways distance from original track at 90° heading change.",
                zh: "橫距（Transfer）：船舶航向改變 90° 時，垂直偏離原航線的橫向距離。",
                explain: "看圖時找「90° 位置橫向偏出原航線」那條較短的水平箭頭。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 29 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 2"
              },
              {
                cells: ["<mark>Tactical Diameter</mark>", "Sideways distance from original track at <b>180°</b>", "<mark>≤ 5 L</mark>"],
                en: "Tactical Diameter: Sideways distance from original track at 180° heading change. IMO Limit: ≤ 5 L.",
                zh: "旋迴初徑（Tactical Diameter）：船舶航向改變 180°（掉頭）時，偏離原航線的橫向距離。IMO 上限：不得超過 5 倍船長。",
                explain: "就是 180° 時的橫距！看圖時找「最上面那條較長的水平箭頭」，代表掉頭需要多寬的水面。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 29 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 2"
              },
              {
                cells: ["<mark>Drift Angle</mark>", "Angle between ship centerline and circle tangent", "—"],
                en: "Drift Angle: Angle between ship centerline and circle tangent.",
                zh: "漂角（Drift Angle）：船舶首尾中線與迴轉圈切線之間的夾角。",
                explain: "船轉彎時並不是正切著圓圈走，而是船頭稍微向圓內、船尾稍微向圓外（像甩尾），中間這個夾角就是漂角。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 29"
              },
              {
                cells: ["<mark>Pivot Point</mark>", "Turning point: <b>1/4 L from bow</b> (ahead), <b>1/4 L from stern</b> (astern)", "—"],
                en: "Pivot Point: Turning point (zero drift angle) — 1/4 L from bow when making headway, 1/4 L from stern when making sternway.",
                zh: "轉心（Pivot Point）：船舶旋轉的支點（漂角為零）——前進時約位於船首起 1/4 船長處，倒車時約位於船尾起 1/4 船長處。",
                explain: "整艘船繞著這一點轉動；前進時轉心靠前，因此舵到轉心的力臂較長，舵效好。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 28, 32 & 04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 4"
              },
              {
                cells: ["<mark>Initial Turning</mark>", "Distance with <b>10° rudder</b> until heading changes <b>10°</b>", "<mark>≤ 2.5 L</mark>"],
                en: "Initial Turning Ability: With 10° rudder angle, the ship should not travel more than 2.5 L by the time heading changes by 10°.",
                zh: "初始迴轉能力：操 10° 舵角至航向改變 10° 時，船舶航行距離不得超過 2.5 倍船長。",
                explain: "測試船舶對小舵角的起步反應是否靈敏，不能打舵後走太遠才開始轉。",
                ref: "04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 2 & 04_Supp_Manoeuvring_Trials_Guide_1-15.pdf · p. 5"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Speed drops by <b>1/4 after 90°</b> and <b>1/3 after 180°</b>. With a right-handed propeller, turning to <b>port</b> is quicker and slightly smaller.",
                zh: "轉過 90° 後船速下降約 1/4，轉過 180° 後下降約 1/3。配備右旋螺旋槳的船，向左舷轉圈會較快且半徑略小。",
                explain: "轉彎時船身側滑產生很大水阻力，所以自然掉速；前進時右旋槳微弱側推力把船頭拉向左，故全程前進轉大圈向左稍快。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 27"
              }
            ]
          }
        ]
      },
      {
        title: "Stopping Ability (Crash Stop Test) & Shipboard Info",
        zhTitle: "急停測試與船上操縱資料",
        blocks: [
          {
            type: "image",
            src: "assets/stopping_test_diagram.svg",
            alt: "Stopping Ability / Crash Stop Test Diagram",
            caption: "Stopping Ability / Crash Stop Test（點擊下方表格每一列查看中文直譯與解釋）"
          },
          {
            type: "table",
            memorize: true,
            headers: ["Term", "Meaning", "IMO Limit"],
            rows: [
              {
                cells: ["<mark>Track Reach</mark>", "Distance along the <b>curved path</b> from <i>full astern</i> to stop", "<mark>≤ 15 L</mark> (large ships: max <mark>20 L</mark>)"],
                en: "Track Reach: Distance along the curved path from full astern order until ship stops. IMO Limit: ≤ 15 L (large displacement ships: max 20 L).",
                zh: "航跡衝程（Track Reach）：從下達「全速倒車」指令至船舶完全停止期間，沿實際彎曲航跡所走過的距離。IMO 上限：≤ 15 倍船長（大型高排水量船經批准可放寬，但絕不可超過 20 倍船長）。",
                explain: "看圖時找「沿著紅色彎曲線」量的距離；IMO 停船合格線量的是 Track Reach！",
                ref: "04_Supp_Ship_Manoeuvring_and_Handling.pdf · pp. 3–4"
              },
              {
                cells: ["<mark>Head Reach</mark>", "<b>Straight distance</b> along original course from <i>full astern</i> to stop", "—"],
                en: "Head Reach: Straight-line distance along the original course from full astern until dead in the water.",
                zh: "縱衝程／正衝程（Head Reach）：從下達「全速倒車」指令至船在水中完全停定期間，沿原航線直線方向前進的距離。",
                explain: "看圖時找「垂直向上直線」那條藍色箭頭（只算往前走了多遠，不算側移）。",
                ref: "04_Supp_Ship_Manoeuvring_and_Handling.pdf · pp. 3–4"
              },
              {
                cells: ["<mark>Lateral Deviation</mark>", "<b>Sideways distance</b> from original course when stopped", "—"],
                en: "Lateral Deviation: Sideways distance drifted off the original course when stopped.",
                zh: "橫移距離（Lateral Deviation）：船舶停定時，橫向偏離原航線的距離。",
                explain: "右旋船全速倒車時因強大側推力會把船頭甩向右邊，所以停下來時船會偏在原航線右側一段距離。",
                ref: "04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 3"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Shipboard manoeuvring info (<b>Res. A.601(15)</b>): <mark>Pilot Card</mark>, <mark>Wheelhouse Poster</mark>, and <mark>Manoeuvring Booklet</mark>.",
                zh: "船上操縱資料（IMO 第 A.601(15) 號決議）：領航員卡（Pilot Card）、駕駛台海報（Wheelhouse Poster）及操縱手冊（Manoeuvring Booklet）。",
                explain: "這三份文件必須常備於船上，讓船長、OOW 及登船的領航員隨時查閱本船的轉彎與停船數據。",
                ref: "04_Supp_Ship_Manoeuvring_and_Handling.pdf · p. 1"
              }
            ]
          }
        ]
      },
      {
        title: "Effect of Trim",
        zhTitle: "縱傾（艏艉吃水差）的影響",
        blocks: [
          {
            type: "table",
            headers: ["Aspect", "Trimmed by the Stern (艉傾)", "Trimmed by the Head (艏傾)"],
            rows: [
              {
                cells: ["<b>Pivot Point</b>", "Farther <mark>aft</mark>", "Farther <mark>forward</mark>"],
                en: "Pivot Point: Trimmed by the stern moves farther aft; trimmed by the head moves farther forward.",
                zh: "轉心位置：艉傾時轉心較靠後；艏傾時轉心較靠前。",
                explain: "哪一頭吃水深、阻力大，轉心就會被拉向那一頭。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 36"
              },
              {
                cells: ["<b>Turning Circle</b>", "<mark>Larger</mark>", "<mark>Smaller</mark>"],
                en: "Turning Circle: Trimmed by the stern gives a larger turning circle; trimmed by the head gives a smaller turning circle.",
                zh: "迴轉圈大小：艉傾時迴轉圈較大（旋迴初徑增大）；艏傾時迴轉圈較小。",
                explain: "艉傾時轉心靠後，舵到轉心的力臂變短，所以轉彎半徑較大；艏傾則相反。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 36"
              },
              {
                cells: ["<b>Power</b>", "Develops <mark>full power</mark>", "Does <mark>not</mark> develop full power"],
                en: "Power: Trimmed by the stern develops maximum power; trimmed by the head does not develop full power.",
                zh: "推進功率：艉傾時可發揮最大功率；艏傾時無法發揮全部功率。",
                explain: "艉傾讓螺旋槳完全深浸水中、效率最高；艏傾會讓船尾抬高、螺旋槳浸水不足甚至空轉。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 36"
              },
              {
                cells: ["<b>Steering</b>", "<mark>Steers easily</mark>", "<mark>Hard to steer</mark>; once turning, <mark>hard to stop swinging</mark>"],
                en: "Steering: Trimmed by the stern steers easily; trimmed by the head is hard to steer and hard to check once swinging.",
                zh: "操舵性能：艉傾時容易操舵；艏傾時難以操舵，而且一旦開始偏轉便難以止住（難保向）。",
                explain: "因此正常航行時船舶幾乎都會刻意保持「平吃水或略為艉傾」，極少刻意艏傾。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 36"
              }
            ]
          }
        ]
      },
      {
        title: "Effect of Loading",
        zhTitle: "載重狀態（滿載 vs 輕載）的影響",
        blocks: [
          {
            type: "table",
            headers: ["Aspect", "Deeply Laden (滿載)", "Lightly Laden (輕載)"],
            rows: [
              {
                cells: ["<b>Speed & Stopping</b>", "<mark>Carries way longer</mark>; <mark>slow</mark> to speed up or stop; more impact damage", "<mark>Quick</mark> to engine orders; <mark>easy to stop</mark>; less impact damage"],
                en: "Speed & Stopping: Deeply laden carries way longer, slow to speed up or stop, causes more damage on impact; lightly laden responds quickly to engines, stops easily, causes less impact damage.",
                zh: "速度與停船：滿載船滑行更遠、加減速遲緩、碰撞破壞更大；輕載船對主機反應靈敏、容易煞停、碰撞破壞較小。",
                explain: "滿載船質量與慣性極大，起步和煞停都很慢；輕載船身輕，容易加速也容易停下。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 35"
              },
              {
                cells: ["<b>Steering</b>", "<mark>Slow</mark> to answer helm", "<mark>Quick</mark> to answer helm"],
                en: "Steering: Deeply laden is slow to answer helm; lightly laden is sensitive / quick to answer helm.",
                zh: "操舵反應：滿載船應舵較慢（航向較穩定）；輕載船對舵反應靈敏。",
                explain: "輕載船打一點舵就很快轉向，也容易繞著船錨轉動。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 35"
              },
              {
                cells: ["<b>Turning Circle</b>", "<mark>Larger</mark> turning circle", "<mark>Smaller</mark> turning circle; more <mark>side-slip</mark>"],
                en: "Turning Circle: Deeply laden has a larger turning circle; lightly laden has a smaller turning circle with more skid and side-slip.",
                zh: "迴轉圈：在相同航速下，滿載船迴轉圈較大；輕載船迴轉圈較小，但較易產生側滑（skid / side-slip）。",
                explain: "輕載船吃水淺，水下側面阻力小，轉彎時船身較易向外滑移。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 35"
              },
              {
                cells: ["<b>Wind</b>", "<mark>Less</mark> affected by wind", "<mark>Most</mark> affected by wind"],
                en: "Wind: Deeply laden is less affected by wind; lightly laden is affected by wind to a maximum.",
                zh: "受風影響：滿載船受風影響較小（吃水深、乾舷低）；輕載船受風影響最大（風壓差顯著）。",
                explain: "輕載船大片船身露出水面像一面大風帆，稍有橫風就會大幅漂偏（leeway）。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 35"
              }
            ]
          },
          {
            type: "list",
            items: [
              {
                en: "Best handling condition: <mark>half to two-thirds loaded</mark> and <mark>trimmed slightly by the stern</mark>.",
                zh: "最佳操縱狀態：載重達二分之一至三分之二，並略微艉傾。",
                explain: "既不會像空船那樣容易被風吹偏、螺旋槳露出水面，也不會像極滿載那樣遲鈍難停。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 35"
              }
            ]
          }
        ]
      },
      {
        title: "Carrying Way",
        zhTitle: "餘速（慣性滑行）",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "A ship slides farthest when she is <mark>large, deeply loaded, smooth and clean-hulled, and narrow (fine form)</mark>.",
                zh: "當船舶體積大、滿載、船殼光滑清潔且船型修長流線時，其慣性滑行距離最遠。",
                explain: "大且重代表慣性大；船底光滑無藤壺且船型流線代表水阻力小，因此停車後滑得特別遠。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 38"
              },
              {
                en: "When <mark>deeply loaded</mark>, she carries her way <mark>up to 3 times farther</mark> than when light.",
                zh: "船舶滿載時的餘速滑行距離，最多可達輕載時的 3 倍。",
                explain: "重船加速慢、減速也慢；進港滿載時必須比空船提早很多開始減速。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 38"
              },
              {
                en: "Between two ships of the same weight, the <mark>narrower (finer)</mark> ship speeds up faster and slides farther.",
                zh: "兩艘排水量相近的船相比，船型較窄長流線的那艘加速更快，而且滑行距離更遠。",
                explain: "重量（慣性）相同時，流線型船體的水阻力比肥大型船體小得多。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 38"
              },
              {
                en: "<mark>Never have too much way (speed) in narrow waters</mark>, because stopping takes time and distance.",
                zh: "在狹窄水域切勿保持過高航速（過大餘速），因為停船需要相當的時間和距離。",
                explain: "大船即使急倒車仍需滑行數個船長，在狹窄航道開太快會來不及避碰或避淺。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 38"
              }
            ]
          }
        ]
      },
      {
        title: "Effect of Shallow Water",
        zhTitle: "淺水效應",
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "Starts when water depth is <mark>less than 2× draught</mark>; steering gets unstable at <mark>≤ 1.5× deepest draught</mark>.",
                zh: "當水深小於吃水的 2 倍時開始出現淺水效應；當水深等於或小於最大吃水的 1.5 倍時，操舵會變得不穩定。",
                explain: "例如船吃水 8 米，水深低於 16 米就有淺水效應；低於 12 米時舵就會變得難以控制。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 42–43"
              },
              {
                en: "Higher bow and stern waves, <mark>loss of speed</mark>, and <mark>more vibration</mark>.",
                zh: "船首波與船尾波增高，出現失速及震動加劇。",
                explain: "淺水中被船排開的水難以迅速補充，令波浪升高、阻力大增，螺旋槳在紊流中運轉造成劇烈震動。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 41"
              },
              {
                en: "<mark>Slow steering</mark> and <mark>larger turning circle</mark> (rudder works in a partial vacuum).",
                zh: "應舵遲緩且迴轉圈直徑增大（船舵在局部真空／低壓區內運作）。",
                explain: "水流經過船底受限，流向船舵的水流變差，導致舵效下降、轉彎半徑變大。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 41–42"
              },
              {
                en: "<mark>Squat</mark>: Ship sinks lower in the water, reducing under-keel clearance (UKC) and risking grounding.",
                zh: "船體下沉（Squat）：船舶在淺水航行時因水動力作用整體下沉，減少富餘水深（UKC）並增加擱淺風險。",
                explain: "船底與海床間隙變窄，水流加速導致水壓下降（伯努利效應），把船身往下吸向海底；船速越快，下沉越嚴重。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · pp. 41–43"
              },
              {
                en: "<mark>Smelling the Ground</mark>: Ship suddenly turns toward and then sharply away from shallow water.",
                zh: "嗅底現象（Smelling the Ground）：船舶接近極淺水域或淺灘時，會先突然偏向淺水，再猛烈偏離。",
                explain: "當船尾或船首突然進入淺灘區時，水壓劇烈失衡會造成船身無預警大幅偏轉（sheer）。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 42"
              },
              {
                en: "<b>How to reduce it</b>: <mark>Slow down</mark> (or stop engines), or <mark>increase UKC</mark> (move to deeper water or sail at higher tide).",
                zh: "減輕方法：減速（或停車），或者增加富餘水深（UKC，例如駛入深水區、趁高潮航行或可行時排壓載水）。",
                explain: "Squat 與船速平方成正比，因此「減速」是最直接、最立竿見影的應對方法。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 43"
              }
            ]
          }
        ]
      },
      {
        title: "Six Freedoms of Motion",
        zhTitle: "船舶六個自由度運動",
        blocks: [
          {
            type: "image",
            src: "assets/six_freedoms_of_motion.svg",
            alt: "Six Freedoms of Motion of a Ship",
            caption: "Six Freedoms of Motion — 3 種平移（藍）＋ 3 種旋轉（橙）"
          },
          {
            type: "list",
            items: [
              {
                en: "<b>Linear motions (3)</b>: <mark>Surge</mark> (forward/backward), <mark>Sway</mark> (side to side), <mark>Heave</mark> (up/down).",
                zh: "三種線性平移運動：縱盪（Surge，前後移動）、橫盪（Sway，左右平移）、垂盪（Heave，上下起伏）。",
                explain: "三種運動都是整艘船沿著 X、Y、Z 三條軸作直線平移，不會傾斜旋轉。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 40"
              },
              {
                en: "<b>Rotational motions (3)</b>: <mark>Roll</mark> (tilting side to side), <mark>Pitch</mark> (bow/stern rocking up &amp; down), <mark>Yaw</mark> (bow swinging left/right).",
                zh: "三種旋轉運動：橫搖（Roll，左右搖擺）、縱搖（Pitch，船首尾上下顛簸）、艏搖（Yaw，船首左右擺動）。",
                explain: "三種運動都是船體分別繞著縱軸（X）、橫軸（Y）、垂直軸（Z）旋轉。",
                ref: "04_Theory_of_Ship_Handling_Notes_2026.pdf · p. 40"
              }
            ]
          }
        ]
      }
    ]
  }
];
