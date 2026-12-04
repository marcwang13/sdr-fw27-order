/* SUN DAY RED FW27 季節商品資訊（依 FW27 訂單本與型錄 VLP 資料整理）
   只放商品本身的資訊（材質、機能、設計）。不放任何價格、銷售目標、折扣、內部時程。
   season = 季節商品面板（右上「季節商品資訊」按鈕）。圖文版：卡片 pick 依條件自動帶該系列商品圖。 */
window.SDR_STORY = {
  season: {
    title: 'FW27 季節商品資訊',
    lead: 'FW27 分常態 CORE 系列和每月上市的主題系列，7 到 11 月每個月都有新主題；另有亞洲限定（AP SMU）服裝、FW27 鞋款，和 Vessel 合作的球袋。',
    sections: [
      {
        h: '上市節奏',
        note: '各款實際上市月以商品卡上的月份為準。',
        table: {
          head: ['月份', '服裝', '配件／球袋／鞋'],
          rows: [
            ['CORE', 'Icon、條紋 POLO，Heritage 連帽衫，CORE / PERFORMANCE 機能款', '帽款、手套、皮帶、球 Tee、桿套、包款；Player V 6 分隔腳架球袋'],
            ['7月', 'THE OPEN ROUND、OPEN ROUND CAPSULE、GENTLEMAN CAPSULE、SUMMER IN SPAIN；AP SMU 開始', 'Highland 4 分隔球袋；鞋款大部分 7 月到'],
            ['8月', 'THE MEMBERSHIP；AP SMU', 'Alto 職業球袋、帆布托特包、Alto 桿套'],
            ['9月', 'PERFORMANCE COURT-15、THE GROUNDS、THIS IS FIRE；AP SMU', 'Court 15 網球托特包、老虎圖騰脖圍；Osprey Suede／AW 鞋'],
            ['10月', 'VENOM II、細直條紋系列', 'Last Round 桿套與球袋、Venom 桿套、Vessel Venom 球袋'],
            ['11月', 'VINTAGE CAMO CAPSULE', '復古迷彩桿套、4 分隔球袋']
          ]
        }
      },
      {
        h: '服裝系列',
        cards: [
          { t: 'CORE', pick: [{ sheet: '服裝-男', theme: 'CORE', n: 3 }, { theme: 'CORE / PERFORMANCE', n: 2 }], b: [
            '經典 POLO 外型，加上為 Tiger 揮桿需求做的設計，球場外也能穿。',
            '領內縫支撐片；側開衩、前短後長下襬，紮進褲子比較穩。',
            '15 條紋 Tiger 標誌，柔軟、高密度多層加工。',
            'CORE / PERFORMANCE：Venom XV、Stinger 機能 POLO、機能短袖 T、Field 鬆緊短褲。'
          ]},
          { t: 'AP SMU 亞洲限定', pick: [{ sheet: '服裝-男', theme: 'AP SMU', n: 3 }, { sheet: '服裝-女', theme: 'AP SMU', n: 2 }], b: [
            '亞洲限定款，男女都有，7–9 月分批上市。',
            '男款：Core 機能 POLO、條紋 POLO、Icon T 恤、圓領大學 T、防風外套。',
            '女款：POLO、褲裙、Hybrid 套頭衫、拉鍊外套。',
            '機能 POLO 用 CARVICO 布，尼龍 71%／彈性纖維 29%，160g/m²。'
          ]},
          { t: '7–8 月主題', pick: [{ theme: 'THE OPEN ROUND', n: 1 }, { theme: 'THE OPEN ROUND CAPSULE', sheet: '服裝-男', n: 1 }, { theme: 'GENTLEMAN CAPSULE', n: 1 }, { theme: 'SUMMER IN SPAIN', sheet: '服裝-男', n: 1 }, { theme: 'THE MEMBERSHIP', sheet: '服裝-男', n: 1 }], b: [
            'THE OPEN ROUND：Studio、粗條紋、紙花印花 POLO；CAPSULE 有 Open Round 大學 T 和 Highland 格紋提花 POLO。',
            'GENTLEMAN CAPSULE：喀什米爾混紡針織 POLO、Dynam 打褶長褲。',
            'SUMMER IN SPAIN：泡泡紗條紋連帽衫與短褲。',
            'THE MEMBERSHIP（8 月）：提花格紋，Alto 直條提花 POLO（女款是無袖）、Stride 拼色 POLO。'
          ]},
          { t: '9–11 月主題', pick: [{ theme: 'THE GROUNDS', n: 2 }, { theme: 'THIS IS FIRE', n: 1 }, { theme: 'VINTAGE CAMO CAPSULE', sheet: '服裝-男', n: 2 }], b: [
            'THE GROUNDS（9 月）：麻花針織開襟衫、Redwood 絎縫 1/4 拉鍊衫和連帽衫。',
            'THIS IS FIRE（9 月）：相框印花 POLO。',
            '10 月：細直條紋 POLO、Luxe 細直條紋運動外套、Icon 羊羔絨 1/2 拉鍊衫。',
            'VINTAGE CAMO（11 月）：美麗諾羊毛 92% 開襟衫、825 打褶長褲，同主題有桿套和球袋。'
          ]},
          { t: 'PERFORMANCE', pick: [{ sheet: '服裝-男', theme: 'SDR PERFORMANCE-COURT-15（US OPEN 8/30-9/12）', n: 3 }, { theme: 'SDR PERFORMANCE - VENOM II', n: 1 }], b: [
            'COURT-15（9 月，搭 US OPEN 8/30–9/12）：Doubles 網球 POLO、Icon 網球 T、機能鬆餅格連帽衫，配 Court 15 網球托特包。',
            'VENOM II（10 月）：Phased Out 漸層機能 POLO、Stinger 機能 POLO。'
          ]}
        ]
      },
      {
        h: '鞋款、球袋與配件',
        cards: [
          { t: 'FW27 鞋款', pick: [{ sheet: '鞋款', q: 'pioneer', n: 2 }, { sheet: '鞋款', q: 'presidio', n: 1 }, { sheet: '鞋款', q: 'osprey', n: 2 }, { sheet: '鞋款', q: 'slide', n: 1 }], b: [
            'Pioneer：Cypress、Magnolia（含 LE）、Willow；女款 Cypress 2 月到。',
            'Presidio、Presidio Tour。',
            'Osprey：基本款 7 月，Suede、AW 9 月，另有女款。',
            '拖鞋：Jupiter Slide、Recovery Slide。'
          ]},
          { t: '球袋', pick: [{ sheet: '球袋', n: 4 }], b: [
            'Player V 6 分隔腳架球袋：和 Vessel 合作，交叉紋理 PU 皮革，紀念 Tiger 的 15 座大賽冠軍。',
            'Rotator 腳架系統、輕量碳纖維腳架、EQ2 雙肩背帶，雙水瓶收納位。',
            '各月主題都有對應球袋：Highland、Alto、Last Round、Venom、復古迷彩。'
          ]},
          { t: '配件', pick: [{ sheet: '配件', theme: 'CORE', n: 3 }, { sheet: '配件', theme: 'LAST ROUND', n: 1 }], b: [
            'CORE 配件：帽款、手套、皮帶、球 Tee、桿套、包款、球袋毛巾。',
            '主題桿套：Alto、Last Round、Venom、復古迷彩，跟同主題球袋成套。'
          ]}
        ]
      }
    ],
    foot: '內容依 FW27 訂單本與型錄資料整理，只放商品資訊。'
  }
};
