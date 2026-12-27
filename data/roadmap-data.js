window.ROADMAP = {
 "chapters": [
  {
   "no": 1,
   "zh": "陣列",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "704",
       "t": "Binary Search",
       "zh": "二分查找",
       "slug": "binary-search",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "二分搜尋：區間不變量",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-17",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Binary Search 章第一題。閉區間 left<=right、mid±1，一次就對。fuzz 30 萬筆全過。複雜度 O(log n)/O(1) 答對。"
        }
       ]
      },
      {
       "n": "27",
       "t": "Remove Element",
       "zh": "移除元素",
       "slug": "remove-element",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "快慢指針：原地覆寫",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-13",
         "kind": "練習",
         "level": "靠引導",
         "note": "後來改快慢指針（一個變數記放到第幾格、不是 val 就覆蓋過去）寫完，20 萬組 fuzz 全過。選了兩頭夾（left/right 交換），卡在邊界：① while left<right 導致最後一格沒檢查（[2] val=1 回 0）② 內層 while 只擋 right>0，right 退過 left 再交換把 val 換回前面（[2,3,3] val=3 → [3,2,3]）。另外搞不懂 judge 為何 Expected 顯示陣列（它印 nums 前 k 格）。AI 失誤：讀到舊版 code、太晚解釋 judge、太晚建議換寫法，使用者情緒失控，先停。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "靠引導",
         "note": "隔天閉卷重寫。第一版條件寫反：遇到 == val 才動作，還從 nums[left] 抄回 nums[i]（[1] val=2 回 0）。使用者問『是要找與 val 相等的？』，AI 講『找不等於 val 的、寫到 left、left++』後一次改對，fuzz 全過。283 昨晚獨立用出同一招，但換成 27 就把『留哪些』搞反。"
        },
        {
         "date": "2026-11-15",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題複習。快慢指針：left＝下一個寫入位置，nums[i]!=val 就寫到 nums[left++]，條件和方向都對了；20 萬組 fuzz 0 錯。"
        },
        {
         "date": "2026-11-18",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單 2/3。快慢指針：left＝下一個寫入位置，nums[i]!=val 就寫到 nums[left] 再 left++。一次就對，fuzz 30 萬筆全過。"
        }
       ]
      },
      {
       "n": "977",
       "t": "Squares of a Sorted Array",
       "zh": "有序数组的平方",
       "slug": "squares-of-a-sorted-array",
       "star": "⭐",
       "st": "y26",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-13",
         "kind": "練習",
         "level": "有小提示",
         "note": "Two Pointers 章。自己的想法是分正負情況處理，方向被打斷；AI 提示『平方最大一定在頭或尾、從結果尾端往前填』後一次寫對，30 萬組 fuzz（含全負數）0 mismatch。小地方：Math.Pow 走 double 再轉 int，直接 x*x 較好；idx>=0 條件多餘。同晚 27 卡很久、情緒很差，自評『簡單題想不到＝沒天份』。"
        }
       ]
      },
      {
       "n": "209",
       "t": "Minimum Size Subarray Sum",
       "zh": "长度最小的子数组",
       "slug": "minimum-size-subarray-sum",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "可變滑動窗口",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-02",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "副線二刷。想法和複雜度一開始就對（可變窗口，右擴左縮）。卡在邊界，改了 4 版：① while 條件在 right 到底時就停、沒機會檢查最後的 sum ② res 初始值用 nums.Length 當「沒找到」，答案剛好等於 n 時誤判 ③ 修迴圈時曾寫出無窮迴圈（right < n-1）、陣列越界（right 先加再讀）。AI 只給最小反例 [1] t=1／t=2 和方向提示，修法自己想出。累到想放棄但寫完。30 萬組 fuzz＋10^5 大陣列 0 mismatch。 同晚重寫成標準版（for 擴張＋內層 while 收縮，長度用 i-left+1），一次過 fuzz。"
        },
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "閉卷重寫。釐清題意為總和至少達到 target，之後自行完成。左指標從 -1 開始，先遞增再計長度並扣掉該元素。兩組原檔註記的測資及 10 萬組隨機測試皆與暴力解一致。"
        }
       ]
      }
     ]
    },
    {
     "g": "滑動視窗鞏固",
     "items": [
      {
       "n": "209",
       "t": "Minimum Size Subarray Sum",
       "zh": "长度最小的子数组",
       "slug": "minimum-size-subarray-sum",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "可變滑動窗口",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-02",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "副線二刷。想法和複雜度一開始就對（可變窗口，右擴左縮）。卡在邊界，改了 4 版：① while 條件在 right 到底時就停、沒機會檢查最後的 sum ② res 初始值用 nums.Length 當「沒找到」，答案剛好等於 n 時誤判 ③ 修迴圈時曾寫出無窮迴圈（right < n-1）、陣列越界（right 先加再讀）。AI 只給最小反例 [1] t=1／t=2 和方向提示，修法自己想出。累到想放棄但寫完。30 萬組 fuzz＋10^5 大陣列 0 mismatch。 同晚重寫成標準版（for 擴張＋內層 while 收縮，長度用 i-left+1），一次過 fuzz。"
        },
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "閉卷重寫。釐清題意為總和至少達到 target，之後自行完成。左指標從 -1 開始，先遞增再計長度並扣掉該元素。兩組原檔註記的測資及 10 萬組隨機測試皆與暴力解一致。"
        }
       ]
      },
      {
       "n": "3",
       "t": "Longest Substring Without Repeating Characters",
       "zh": "",
       "slug": "longest-substring-without-repeating-characters",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-03",
         "kind": "閉卷",
         "level": "獨立",
         "note": "滑動窗口二刷，只釐清輸入可能包含哪些字元。自行用字元計數維護窗口，遇重複就縮左界。C# 原檔通過 97,656 組窮舉、10 萬組隨機對拍及 2 組長度 50,000 的邊界測試。自行答對時間 O(n)、空間 O(m)，m 為輸入中不同字元的數量。題目字元集固定時，空間也可視為 O(1)。"
        }
       ]
      },
      {
       "n": "1004",
       "t": "Max Consecutive Ones III",
       "zh": "",
       "slug": "max-consecutive-ones-iii",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-03",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Sliding Window 題庫。只解釋題意，零提示。for 擴張右界；遇到 0 且額度用完時 while 收左界（左界跨過 0 才還額度），再扣額度、算長度。我把 C# 原檔照原樣改成 Python，跑 30 萬組暴力對拍和 10^5 長度大陣列，全部通過。"
        }
       ]
      },
      {
       "n": "904",
       "t": "Fruit Into Baskets",
       "zh": "",
       "slug": "fruit-into-baskets",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-04",
         "kind": "閉卷",
         "level": "獨立",
         "note": "自己提出按種類計數，注意到題目要求連續。初版用集合，AI 回報反例時，使用者表示已知道該問題。自行完成字典計數版，舊失敗案例回傳 5，10 萬組隨機測試與暴力解一致。"
        }
       ]
      },
      {
       "n": "438",
       "t": "Find All Anagrams in a String",
       "zh": "",
       "slug": "find-all-anagrams-in-a-string",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "固定滑動窗口＋計數",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-04",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "副線二刷（一刷 06-17 Python）。想法自己講：雙指針＋計數＋一個變數記剩幾個。AI 只問了「怎麼判斷是重新排列、進出怎麼更新」，並提醒只看存不存在不夠（重複字母）、建議 int[26]。寫出的是可變視窗版：字母超量或視窗滿就縮左邊，len==0 且該字母計數為 0 即命中——不是固定視窗標準版但正確。一次過 30 萬組 fuzz＋3 萬字大字串。沒講複雜度就寫了。97 魔術數字可改 'a'。"
        },
        {
         "date": "2026-12-05",
         "kind": "閉卷",
         "level": "獨立",
         "note": "自己提出記錄 p 的字母數量、出現負數就縮窗，以 26 格陣列實作。C# 原檔與逐窗排序的暴力解對拍 10 萬組全過。"
        }
       ]
      },
      {
       "n": "567",
       "t": "Permutation in String",
       "zh": "",
       "slug": "permutation-in-string",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "滑動窗口二刷。只釐清題意，使用者自行完成，以 26 格陣列計字母配額，遇到超額就縮左界。C# 原檔通過 43,560 組窮舉、10 萬組隨機對拍及 3 組長度上限附近的測試。"
        }
       ]
      },
      {
       "n": "424",
       "t": "Longest Repeating Character Replacement",
       "zh": "",
       "slug": "longest-repeating-character-replacement",
       "star": "",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-06",
         "kind": "練習",
         "level": "靠引導",
         "note": "六月 AC 後重寫。釐清題意後，使用者自行看出範例的兩種換法。應使用者詢問以前的做法，AI 提醒固定目標字母逐個跑滑窗，類比 1004。使用者自行寫完，略過未出現的字母。C# 原檔通過 183,656 組窮舉、隨機對拍及邊界測試。"
        },
        {
         "date": "2026-12-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天到期閉卷重寫。本輪未給解題提示。自行逐個固定已出現的目標字母跑滑窗，先納入右端字元再縮到合法。C# 原檔通過 83,652 組窮舉、10 萬組隨機對拍及 4 組範例與邊界測試。"
        },
        {
         "date": "2026-12-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "到期重寫，距上次 3 天，本輪未給解題提示。只滑窗檢查有出現過的目標字母。C# 原檔通過 83,652 組窮舉、10 萬組隨機對拍與 2 組最大長度測試。難題複習 2/3，下次 12-17。"
        },
        {
         "date": "2026-12-21",
         "kind": "閉卷",
         "level": "獨立",
         "note": "到期後重寫，距上次 11 天，本輪未給解題提示。沿用逐個目標字母的滑窗，找到整串長度時提早結束。C# 原檔通過 183,654 組測試。難題複習 3/3，畢業。"
        }
       ]
      },
      {
       "n": "76",
       "t": "Minimum Window Substring",
       "zh": "",
       "slug": "minimum-window-substring",
       "star": "",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "59",
       "t": "Spiral Matrix II",
       "zh": "螺旋矩阵II",
       "slug": "spiral-matrix-ii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "模擬：邊界不變量",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "前綴和 Prefix Sum",
     "items": [
      {
       "n": "238",
       "t": "Product of Array Except Self",
       "zh": "",
       "slug": "product-of-array-except-self",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "閉卷",
         "level": "獨立",
         "note": "A&H 章前綴和第一題。想法自己講對（左累乘、右累乘兩陣列，idx 取 a[idx-1]×b[idx+1]、越界當 1），複雜度 O(n)/O(n) 對。一次過，30 萬組 fuzz（含 0、負數）0 mismatch。left/right 存的是『含自己』的累乘，所以合併時要錯一格、首尾特判。自己主動提出『感覺可以 O(1)』，追問待做。 LeetCode 22:20 一次 AC。"
        },
        {
         "date": "2026-11-12",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "O(1) 額外空間 follow-up（前綴積原本延後，使用者自己主動寫）。res 先存左積、right 用單一變數從右掃乘上去，一次寫對，30 萬組 fuzz（含 0、負數）0 mismatch。等級記有小提示：兩個方向（左積存進 res、右邊只需一個變數）是 AI 11-09 給的，這次隔 3 天自己寫出來。小地方：res[i]=1 再 *=left 可直接寫成 =left。"
        }
       ]
      },
      {
       "n": "560",
       "t": "Subarray Sum Equals K",
       "zh": "",
       "slug": "subarray-sum-equals-k",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "前綴和＋雜湊",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-11",
         "kind": "練習",
         "level": "靠引導",
         "note": "07-20、07-23 AC 過。這次骨架（累加 sum、dict 先放 (0,1)、查 sum-k）自己寫出，但「查」和「存」混在一起，改四版：①存 sum-k 且先加再算 ②查到只 count++、存 sum 放 else ③拆成兩個迴圈先存完再查 ④一個迴圈先查再存，fuzz 20 萬組全過。我第三輪的解釋太長、使用者看不懂，改用白話（先問前面有幾個 sum-k、再把自己記下來）才通。進難題清單。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日晚間主動再寫一遍，AI 沒給提示。這次一次寫出標準 O(n)/O(n)：dict 先放 (0,1)，每格累加 sum，先把 dict[sum-k] 的次數加進答案，再累計 dict[sum]；查和存已正確拆開且順序正確。隨機陣列（含負數、0）對照 O(n²) 暴力 fuzz 20 萬組，0 mismatch。難題短期驗收 1/3；後續複習仍照使用者決定延後。"
        },
        {
         "date": "2026-11-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題隔 2 天重寫（2/3，原排 11-14，提早一天）。一次寫對：dict 先放 (0,1)、累加 sum、先查 sum-k 加進答案、再記 sum。20 萬組 fuzz（含負數、0）0 mismatch，2 萬個 0 跑 6ms。中途 nvim 跳 11-11 的舊暫存檔，確認無未存內容後刪掉。 寫完講複雜度 O(n)/O(n) 正確。"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "no": 2,
   "zh": "鏈結串列",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "203",
       "t": "Remove Linked List Elements",
       "zh": "移除链表元素",
       "slug": "remove-linked-list-elements",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "dummy head 虛擬頭節點",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "鏈結串列基石題閉卷重寫，本輪無解題提示。自行用虛擬頭節點跳過符合條件的下一個節點，連續刪除時保留前一個節點。C# 原檔通過 39,364 組窮舉、10 萬組隨機測試及 3 組長度 10,000 的邊界測試。"
        }
       ]
      },
      {
       "n": "707",
       "t": "Design Linked List",
       "zh": "设计链表",
       "slug": "design-linked-list",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "鏈結串列基本操作",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "206",
       "t": "Reverse Linked List",
       "zh": "翻转链表",
       "slug": "reverse-linked-list",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "鏈結串列反轉（三指針）",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-08",
         "kind": "閉卷",
         "level": "獨立",
         "note": "鏈結串列基石題閉卷重寫，本輪無解題提示。自行用遞迴反轉，答對時間 O(n)、遞迴堆疊空間 O(n)。C# 原檔通過 29,524 組窮舉、10 萬組隨機對拍及 2 組長度 5,000 的測試，核對原節點的反向順序與尾端。"
        }
       ]
      },
      {
       "n": "92",
       "t": "Reverse Linked List II",
       "zh": "",
       "slug": "reverse-linked-list-ii",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-16",
         "kind": "閉卷",
         "level": "獨立",
         "note": "只釐清題目的位置參數、範例和合法範圍，並協助設定 VS Code 偵錯。使用者自行以遞迴反轉指定區間，確認整體方向後，自行找出後置 ++ 傳入舊值的問題，改為傳入加 1 後的位置。Neovim 的 C# 原檔通過 2,600 組區間窮舉、10 萬組隨機測試與 3 組長度 500 的邊界測試，核對原節點順序與尾端。"
        }
       ]
      },
      {
       "n": "24",
       "t": "Swap Nodes in Pairs",
       "zh": "两两交换链表中的节点",
       "slug": "swap-nodes-in-pairs",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "鏈結串列題庫閉卷重寫，本輪無解題提示。自行用迴圈交換相鄰節點，將上一對的尾端接到交換後的新頭，保留單獨落在尾端的節點。C# 原檔通過 29,524 組窮舉、10 萬組隨機對拍及長度 99、100 的測試，核對原節點順序與尾端。"
        }
       ]
      },
      {
       "n": "19",
       "t": "Remove Nth Node From End of List",
       "zh": "删除链表的倒数第N个节点",
       "slug": "remove-nth-node-from-end-of-list",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "快慢指針：固定間距",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "鏈結串列題庫閉卷重寫，無解題提示。自行用遞迴回程從尾端計數，略過目標節點並把其餘節點接回去。完成後討論迴圈版，AI 提到雙指標間距，使用者提出快慢指標，確認起點、步數與停止位置後自行實作。兩個 C# 版本各通過 350,989 組測試，核對留下的原節點順序與尾端。"
        }
       ]
      },
      {
       "n": "02.07",
       "t": "Intersection of Two Linked Lists",
       "zh": "",
       "slug": "intersection-of-two-linked-lists",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": []
      },
      {
       "n": "142",
       "t": "Linked List Cycle II",
       "zh": "环形链表II",
       "slug": "linked-list-cycle-ii",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "Floyd 判環找入口",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-12-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "只釐清回傳什麼（無環回 null、有環回入環第一個節點）。自己提出 Floyd：快慢指針相遇後，一個回頭、同速走到入口。bug：相遇判斷放在移動前，第一輪兩指針都在 head 直接 break，永遠回傳 head；靠反例 [1]、[1,2]（無環）和手算追蹤，改成先移動再比較。長度 0～12、所有入環位置共 91 種形狀全過。"
        }
       ]
      },
      {
       "n": "146",
       "t": "LRU Cache",
       "zh": "",
       "slug": "lru-cache",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 3,
   "zh": "雜湊表",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "242",
       "t": "Valid Anagram",
       "zh": "有效的字母异位词",
       "slug": "valid-anagram",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "計數陣列",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-08",
         "kind": "閉卷",
         "level": "獨立",
         "note": "新策略（NeetCode 主題順序、先題庫再 NeetCode 測）A&H 章第一題。計數陣列 int[26]，s 加、t 減，減到 <0 提早回 false，最後掃一次 >0。沒先講想法/複雜度就直接寫。30 萬組 fuzz 0 mismatch。O(n)、O(1)。小瑕疵：用 97 魔術數字（寫 'a' 較清楚）；可先比長度就省掉最後那圈。"
        }
       ]
      },
      {
       "n": "1002",
       "t": "Find Common Characters",
       "zh": "查找常用字符",
       "slug": "find-common-characters",
       "star": "☆",
       "st": "y19",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "349",
       "t": "Intersection of Two Arrays",
       "zh": "两个数组的交集",
       "slug": "intersection-of-two-arrays",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "HashSet 去重",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-08",
         "kind": "閉卷",
         "level": "獨立",
         "note": "A&H 章第二題。這次有先講想法和複雜度 O(m+n)/O(n)。口頭想法是『第二個陣列 Add 進同一個 set，加不進去的就是答案』——這樣 nums2 自己重複（nums1=[1], nums2=[2,2]）會誤判；但寫的時候自己改成 Contains 查＋結果用另一個 HashSet 去重，所以 code 是對的。30 萬組 fuzz 0 mismatch。開頭判空那行多餘但無害。"
        }
       ]
      },
      {
       "n": "202",
       "t": "Happy Number",
       "zh": "快乐数",
       "slug": "happy-number",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "閉卷",
         "level": "獨立",
         "note": "想法自己講對（HashSet 記出現過的和，重複＝有環，到 1＝happy）。一次寫對，fuzz 4 萬組（1～20000 全測＋隨機到 int.MaxValue）全過。小地方：最後 return false 執行不到、list 多餘、Math.Pow 走 double 可改 d*d。複雜度事後補講 O(log n)/O(log n)，正確。"
        }
       ]
      },
      {
       "n": "1",
       "t": "Two Sum",
       "zh": "两数之和",
       "slug": "two-sum",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "HashMap 補數查表",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "A&H 章基石（HashMap 補數查表）。存『補數→索引』、看到 nums[i] 在表裡就配對，想法對。第一版用 dict.Add，重複補數會丟例外（[1,1,2,3] t=5），指出後改成索引子設值並加 break。這次沒跑 fuzz（使用者擋掉執行），靠讀程式碼確認。"
        }
       ]
      },
      {
       "n": "454",
       "t": "4Sum II",
       "zh": "四数相加II",
       "slug": "4sum-ii",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "練習",
         "level": "靠引導",
         "note": "第一次寫（meet in the middle）。自己想到用 dictionary、前兩個陣列相加，也自己提出兩個 dictionary 次數相乘的版本（正確）；value 存次數、後半查 -(c+d) 是引導出來的。寫完 fuzz 5000 組＋極值（2^28 不溢位、答案 16 億）全過。11-12 閉卷重寫驗收。"
        }
       ]
      },
      {
       "n": "383",
       "t": "Ransom Note",
       "zh": "赎金信",
       "slug": "ransom-note",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "閉卷",
         "level": "獨立",
         "note": "想法、複雜度 O(n)/O(1) 先講再寫（時間嚴格是 O(m+n)）。int[26] 計 magazine、ransomNote 扣到負就 false，用 'a' 不用魔術數字（242 的建議有吸收）。一次過，30 萬組 fuzz 0 mismatch。 LeetCode 21:51 一次 AC。2019 第一刷 5 次 WA 才過。"
        }
       ]
      },
      {
       "n": "15",
       "t": "3Sum",
       "zh": "三数之和",
       "slug": "3sum",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "排序＋雙指針（N-Sum 骨架）",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-10",
         "kind": "練習",
         "level": "靠引導",
         "note": "骨架自己講出來（固定 i、j/k 對撞、i 跟前一個比去重），但漏講排序、空間誤答 O(n)。寫了四版：①沒排序、收索引、j 多一層 for ②去重放在每輪且跟後一個比、if 只跳一次、k 沒去重 → 漏 [-4,-2,2,2]、重複 [-2,0,0,2,2] ③去重移進命中分支但條件沒守 j<k → [0,0,0] 越界 ④ fuzz 20 萬筆全過。去重位置與條件是我指出的。11-13 閉卷重寫。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "同一天晚上重寫（早上另一台靠引導寫出），所以只算短期記憶、不算隔天驗收，11-12 照排。骨架、三處去重（i 跟前一個比、命中後 j/k 各自跳過相同且守 k>j）都自己寫對；又漏了排序（早上也漏講），fuzz 反例 [3,0,-2,-1] 回空，加 Array.Sort 後 30 萬組 0 mismatch。 事後講複雜度 O(n²)/O(log n)（排序的遞迴堆疊，不算輸出）正確——早上誤答 O(n)，這次對了。也自己確認 j 去重為何不會漏（先 j++ 再跟 j-1 比＝剛用掉的值）。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天驗收（距 11-10 早上第一次一天）。自己寫、沒在 session 講想法；本機檔 08:46 重開、LeetCode 08:53 一次 AC，約 7 分鐘。這次記得排序；i 跟前一個比、命中後 j/k 先各移一格再 while 跳過相同並守 k>j，全對。fuzz 20 萬組全過。下一關：11-14 左右再閉卷一次＋40 Combination Sum II（同一條去重規則的變形）。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單複習（第 2 次）。一次寫對：有排序、i 跟前一格比去重、找到後 j++ k-- 再各自跳過重複。fuzz 0 mismatch。之前卡的『漏排序』『去重跟哪格比』都沒再犯。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日第二次（傍晚，當 NeetCode TP 章測驗）。一次寫對，fuzz 0 mismatch。同一天，不算難題清單另一次（仍 2/3，下次 11-21）。"
        },
        {
         "date": "2026-11-23",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單 3/3，畢業。距上次 11-14 隔 9 天。排序、i 跟 i-1 去重、找到解後兩邊都移再 while 跳重複，一次提交 AC，fuzz 20 萬筆全過。"
        }
       ]
      },
      {
       "n": "18",
       "t": "4Sum",
       "zh": "四数之和",
       "slug": "4sum",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-10",
         "kind": "練習",
         "level": "有小提示",
         "note": "緊接 15 寫，模板自己套過來（排序、兩層固定、內層對撞、命中後去重）。我指出的錯：少內層 while、移動方向反、j 去重條件（先寫 j>0、再寫 j>i，最後才 j>i+1）、四數和 int 溢位。第三版 fuzz 20 萬筆（含 ±1e9）全過。反覆錯在「指針第一個位置是哪一格」的邊界條件。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同一天晚上重寫（早上另一台有小提示），只算短期記憶，11-12 照排。這次自己記得排序、j 去重 j>i+1、long 防溢位；中途自己用 LeetCode 範例跑出錯（只回 [[-2,0,0,2]]），自己除錯修好，AI 沒給提示。改用 tmp=target-(i+j) 再比 k+l，方向 val>0→k++ 正確。20 萬組 fuzz（含 ±1e9 溢位）0 mismatch。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天驗收。LeetCode 09:06 一次 AC（15 是 08:53 交，中間約 13 分鐘）。排序、i/j 去重（j>i+1）、命中後 k/l 先移再 while 跳過並守 l>k、long 防溢位全部自己寫對。target−兩數和的寫法讓方向變成 val>0→k++，也對。fuzz 20 萬組（含 ±1e9）全過。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "跟 15 一起複習。i/j 去重（含 j > i+1）、long 防溢位都對；但 k/l 那段漏了 while(k<l) 外圈，只比一次（[-1,-1] target=3 越界）。使用者問哪裡錯，AI 指出『少了 while(k<l)』後一次改對，fuzz 0 mismatch。"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "no": 4,
   "zh": "字串",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "344",
       "t": "Reverse String",
       "zh": "反转字符串",
       "slug": "reverse-string",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "雙指針反轉",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Two Pointers 章第一題。第一版用 Array.Reverse 不算，改成左右指針交換、left<right 停。fuzz 10 萬筆全過。"
        }
       ]
      },
      {
       "n": "541",
       "t": "Reverse String II",
       "zh": "反转字符串II",
       "slug": "reverse-string-ii",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "151",
       "t": "Reverse Words in a String",
       "zh": "翻转字符串里的单词",
       "slug": "reverse-words-in-a-string",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "28",
       "t": "Find the Index of the First Occurrence in a String",
       "zh": "实现strStr",
       "slug": "find-the-index-of-the-first-occurrence-in-a-string",
       "star": "⭐",
       "st": "y19",
       "d": "E",
       "hi": false,
       "base": "KMP 字串匹配",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "459",
       "t": "Repeated Substring Pattern",
       "zh": "重复的子字符串",
       "slug": "repeated-substring-pattern",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 5,
   "zh": "雙指針",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "11",
       "t": "Container With Most Water",
       "zh": "",
       "slug": "container-with-most-water",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "對撞指針",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Two Pointers 章題庫最後一題（對撞型）。沒講想法直接寫，一次寫對：兩頭夾、面積＝min 高×寬、短的那邊往內移。20 萬組 fuzz（對暴力解）0 mismatch，含 10 萬格大陣列。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日第二次（傍晚，當 NeetCode TP 章測驗）。一次寫對，fuzz 0 mismatch。"
        }
       ]
      },
      {
       "n": "283",
       "t": "Move Zeroes",
       "zh": "",
       "slug": "move-zeroes",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "緊接 27/26 之後使用者主動要『類似的一題』。沒講想法直接寫，一次寫對：left 記寫到第幾格，非 0 就跟 nums[left] 交換、left++。20 萬組 fuzz 0 mismatch。同一招（寫入位置變數）當晚就自己用出來了。"
        }
       ]
      },
      {
       "n": "26",
       "t": "Remove Duplicates from Sorted Array",
       "zh": "",
       "slug": "remove-duplicates-from-sorted-array",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "練習",
         "level": "靠引導",
         "note": "Two Pointers 章，接在 27、977 後的深夜。關鍵『已排序→重複的一定相鄰、跟前一個比』是自己想到；第一版寫的位置從 0 開始、多了 left=i 和內層 while，[1] 回 0。AI 直接講三處改法後寫完，20 萬組 fuzz 全過。使用者情緒很低：『沒有一題是自己寫的』。原地改陣列的 index（寫到第幾格）是當前弱點，27/26/283/80 同一招，隔天要閉卷再寫。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天閉卷重寫，緊接 27 閉卷之後。一次寫對：left 從 1 開始、跟前一格比、不同就寫到 nums[left++]。20 萬組 fuzz 0 mismatch。昨晚靠引導的三處（起點 1、比前一個、不要內層 while）都自己寫出來。"
        }
       ]
      }
     ]
    },
    {
     "g": "N-Sum 家族",
     "items": [
      {
       "n": "15",
       "t": "3Sum",
       "zh": "三数之和",
       "slug": "3sum",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "排序＋雙指針（N-Sum 骨架）",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-10",
         "kind": "練習",
         "level": "靠引導",
         "note": "骨架自己講出來（固定 i、j/k 對撞、i 跟前一個比去重），但漏講排序、空間誤答 O(n)。寫了四版：①沒排序、收索引、j 多一層 for ②去重放在每輪且跟後一個比、if 只跳一次、k 沒去重 → 漏 [-4,-2,2,2]、重複 [-2,0,0,2,2] ③去重移進命中分支但條件沒守 j<k → [0,0,0] 越界 ④ fuzz 20 萬筆全過。去重位置與條件是我指出的。11-13 閉卷重寫。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "同一天晚上重寫（早上另一台靠引導寫出），所以只算短期記憶、不算隔天驗收，11-12 照排。骨架、三處去重（i 跟前一個比、命中後 j/k 各自跳過相同且守 k>j）都自己寫對；又漏了排序（早上也漏講），fuzz 反例 [3,0,-2,-1] 回空，加 Array.Sort 後 30 萬組 0 mismatch。 事後講複雜度 O(n²)/O(log n)（排序的遞迴堆疊，不算輸出）正確——早上誤答 O(n)，這次對了。也自己確認 j 去重為何不會漏（先 j++ 再跟 j-1 比＝剛用掉的值）。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天驗收（距 11-10 早上第一次一天）。自己寫、沒在 session 講想法；本機檔 08:46 重開、LeetCode 08:53 一次 AC，約 7 分鐘。這次記得排序；i 跟前一個比、命中後 j/k 先各移一格再 while 跳過相同並守 k>j，全對。fuzz 20 萬組全過。下一關：11-14 左右再閉卷一次＋40 Combination Sum II（同一條去重規則的變形）。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單複習（第 2 次）。一次寫對：有排序、i 跟前一格比去重、找到後 j++ k-- 再各自跳過重複。fuzz 0 mismatch。之前卡的『漏排序』『去重跟哪格比』都沒再犯。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日第二次（傍晚，當 NeetCode TP 章測驗）。一次寫對，fuzz 0 mismatch。同一天，不算難題清單另一次（仍 2/3，下次 11-21）。"
        },
        {
         "date": "2026-11-23",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單 3/3，畢業。距上次 11-14 隔 9 天。排序、i 跟 i-1 去重、找到解後兩邊都移再 while 跳重複，一次提交 AC，fuzz 20 萬筆全過。"
        }
       ]
      },
      {
       "n": "18",
       "t": "4Sum",
       "zh": "四数之和",
       "slug": "4sum",
       "star": "☆",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-10",
         "kind": "練習",
         "level": "有小提示",
         "note": "緊接 15 寫，模板自己套過來（排序、兩層固定、內層對撞、命中後去重）。我指出的錯：少內層 while、移動方向反、j 去重條件（先寫 j>0、再寫 j>i，最後才 j>i+1）、四數和 int 溢位。第三版 fuzz 20 萬筆（含 ±1e9）全過。反覆錯在「指針第一個位置是哪一格」的邊界條件。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同一天晚上重寫（早上另一台有小提示），只算短期記憶，11-12 照排。這次自己記得排序、j 去重 j>i+1、long 防溢位；中途自己用 LeetCode 範例跑出錯（只回 [[-2,0,0,2]]），自己除錯修好，AI 沒給提示。改用 tmp=target-(i+j) 再比 k+l，方向 val>0→k++ 正確。20 萬組 fuzz（含 ±1e9 溢位）0 mismatch。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天驗收。LeetCode 09:06 一次 AC（15 是 08:53 交，中間約 13 分鐘）。排序、i/j 去重（j>i+1）、命中後 k/l 先移再 while 跳過並守 l>k、long 防溢位全部自己寫對。target−兩數和的寫法讓方向變成 val>0→k++，也對。fuzz 20 萬組（含 ±1e9）全過。"
        },
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "跟 15 一起複習。i/j 去重（含 j > i+1）、long 防溢位都對；但 k/l 那段漏了 while(k<l) 外圈，只比一次（[-1,-1] target=3 越界）。使用者問哪裡錯，AI 指出『少了 while(k<l)』後一次改對，fuzz 0 mismatch。"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "no": 6,
   "zh": "堆疊與佇列",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "232",
       "t": "Implement Queue using Stacks",
       "zh": "用栈实现队列",
       "slug": "implement-queue-using-stacks",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "棧⇄佇列互換",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Stack 章題庫第一題。一個 stack＋_head 變數記隊頭：Push O(1)、Peek 直接回 _head；Pop 每次把整個 stack 倒到暫存 stack、取底、再倒回去（O(n)）。20 萬組隨機操作 fuzz 0 mismatch。正確，但不是標準解：兩個 stack（in/out），out 空了才整批倒，攤還 O(1)。"
        },
        {
         "date": "2026-11-14",
         "kind": "練習",
         "level": "靠引導",
         "note": "改寫成攤還 O(1) 版：in/out 兩個 stack，Push 只進 in，Pop/Peek 在 out 空時才把 in 整批倒過去。兩 stack 分工是 AI 講的；『攤還』AI 講了好幾輪才講清楚（最後用逐步操作表），使用者很不滿解說品質。fuzz 0 mismatch。使用者疑問：單次最糟仍 O(n)，算不算 O(1)。"
        }
       ]
      },
      {
       "n": "225",
       "t": "Implement Stack using Queues",
       "zh": "用队列实现栈",
       "slug": "implement-stack-using-queues",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "Stack 章題庫。方向自己想對：一個 queue＋_head 記頂；Pop 把前 n-1 個搬到新 queue、最後一個就是答案。bug：① 只剩 2 個時 queue.Peek() 空 queue 例外（push1,push2,pop）② 新 top 取成 queue.Peek()（最舊的），應該是倒數第二個（push1..3,pop,top 回 1）。②使用者問哪裡錯，AI 指出位置後改成 _in.Peek()，fuzz 0 mismatch。 複雜度 Push/Top/Empty O(1)、Pop O(n) 正確。follow-up（只用一個 queue：前 n-1 個轉到尾巴）AI 講了做法，使用者說『技巧題過兩週會忘』，沒寫，跳過。"
        }
       ]
      },
      {
       "n": "20",
       "t": "Valid Parentheses",
       "zh": "有效的括号",
       "slug": "valid-parentheses",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "棧：括號配對",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Stack 章題庫。沒講想法直接寫，一次寫對：dict 存「閉→開」，開括號 push，閉括號時空 stack 回 false、pop 出來不配對回 false，最後 stack 要空。30 萬組 fuzz 0 mismatch。"
        },
        {
         "date": "2026-11-16",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode Stack 測驗。沒有提示，dict 存閉括號對應的開括號；遇開括號 push，遇閉括號先擋空 stack、再 pop 比對，收尾確認 stack 為空。30 萬組隨機括號字串對照標準解，0 mismatch。使用 Stack<int> 接 char 會隱式轉型，結果正確；Stack<char> 語意更清楚。"
        }
       ]
      },
      {
       "n": "1047",
       "t": "Remove All Adjacent Duplicates In String",
       "zh": "删除字符串中的所有相邻重复项",
       "slug": "remove-all-adjacent-duplicates-in-string",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Stack 章題庫。自己聯想到 26/27 的讀寫指標，用 stack 寫：跟頂端相同就 pop，否則 push，最後倒進 char[] 從後往前填。一次寫對，20 萬組 fuzz 0 mismatch。"
        }
       ]
      },
      {
       "n": "71",
       "t": "Simplify Path",
       "zh": "",
       "slug": "simplify-path",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "150",
       "t": "Evaluate Reverse Polish Notation",
       "zh": "逆波兰表达式求值",
       "slug": "evaluate-reverse-polish-notation",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-09-04",
         "kind": "閉卷",
         "level": "獨立",
         "note": "RPN 求值。"
        },
        {
         "date": "2026-11-15",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Stack 章題庫。Stack<string>，遇運算子 pop 兩個（先 pop 的是右運算元），一次過；20 萬組 fuzz 0 錯。"
        },
        {
         "date": "2026-11-16",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode Stack 測驗。沒有提示，HashSet 判斷運算子，Stack<string> 保存運算元；先 pop 的放右邊、後 pop 的放左邊，四則運算與往零截斷皆正確。20 萬組隨機合法 RPN 表達式對照生成時答案，0 mismatch。"
        }
       ]
      },
      {
       "n": "215",
       "t": "Kth Largest Element in an Array",
       "zh": "",
       "slug": "kth-largest-element-in-an-array",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "Heap／Top-K",
       "r": [
        true,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "239",
       "t": "Sliding Window Maximum",
       "zh": "滑动窗口最大值",
       "slug": "sliding-window-maximum",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "單調佇列",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "347",
       "t": "Top K Frequent Elements",
       "zh": "前K个高频元素",
       "slug": "top-k-frequent-elements",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-12",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode A&H 測驗（07 月寫過，隔 4 個月）。零提示一次寫對：dict 計次數 → 大小 k 的 min-heap（PriorityQueue 以次數為 priority，超過 k 就 Dequeue 最小）→ 剩下的就是答案。fuzz 10 萬組全過。也可用 451/1338 的 bucket 做到 O(n)。"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "no": 7,
   "zh": "二元樹",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "144",
       "t": "Binary Tree Preorder Traversal",
       "zh": "",
       "slug": "binary-tree-preorder-traversal",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "DFS 遞迴遍歷",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-26",
         "kind": "閉卷",
         "level": "獨立",
         "note": "遞迴＋迭代都寫。"
        }
       ]
      },
      {
       "n": "94",
       "t": "Binary Tree Inorder Traversal",
       "zh": "",
       "slug": "binary-tree-inorder-traversal",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-26",
         "kind": "閉卷",
         "level": "獨立",
         "note": "遞迴過；迭代版沒寫出來。"
        }
       ]
      },
      {
       "n": "145",
       "t": "Binary Tree Postorder Traversal",
       "zh": "",
       "slug": "binary-tree-postorder-traversal",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-26",
         "kind": "閉卷",
         "level": "獨立",
         "note": "遞迴過；迭代版先擱著。"
        }
       ]
      },
      {
       "n": "102",
       "t": "Binary Tree Level Order Traversal",
       "zh": "二叉树的层序遍历",
       "slug": "binary-tree-level-order-traversal",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "BFS 層序遍歷",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-09-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "層序母模板。"
        },
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "二刷閉卷（上次 09-02）。queue＋先記 count 再跑 for 分層，空樹先回傳。20 萬組 fuzz（含 2000 節點）0 mismatch。"
        }
       ]
      },
      {
       "n": "226",
       "t": "Invert Binary Tree",
       "zh": "翻转二叉树",
       "slug": "invert-binary-tree",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "二刷閉卷，沒有 AI 介入。後序：先遞迴左右，再交換。20 萬組 fuzz＋5000 節點鏈 0 mismatch。"
        }
       ]
      },
      {
       "n": "101",
       "t": "Symmetric Tree",
       "zh": "对称二叉树",
       "slug": "symmetric-tree",
       "star": "⭐",
       "st": "y26",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-03",
         "kind": "練習",
         "level": "有小提示",
         "note": "二刷。先問了很多題意（鏡像 vs 兩邊一樣、不規則形狀、只有 root）。AI 用圖走過一次「比較一對節點、外側對外側、內側對內側」後自己寫出，一次對。root==null 回 false（題目 n≥1 走不到，但空樹語意上應為 true）。30 萬組 fuzz（約一半對稱、含近似對稱）0 mismatch。"
        }
       ]
      },
      {
       "n": "104",
       "t": "Maximum Depth of Binary Tree",
       "zh": "二叉树的最大深度",
       "slug": "maximum-depth-of-binary-tree",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "遞迴回傳值（後序聚合）",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-10-26",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "有除錯討論。"
        },
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "基石題重寫（遞迴回傳值）。沒有提示，fuzz 30000 組全過。第二個 if 寫成 root == null && ...，永遠不成立的死碼（本意應是判斷葉子，但葉子不需要特判）。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "複習（距 11-07 三天）。一次寫對，標準寫法：null 回 0，回 1+max(左,右)。"
        }
       ]
      },
      {
       "n": "111",
       "t": "Minimum Depth of Binary Tree",
       "zh": "二叉树的最小深度",
       "slug": "minimum-depth-of-binary-tree",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "只看了題目兩個例子的圖，沒有解法提示。自己處理「單邊為空不算葉子」的陷阱（空的一邊當 int.MaxValue），一次寫對，fuzz 30000 組全過。"
        }
       ]
      },
      {
       "n": "222",
       "t": "Count Complete Tree Nodes",
       "zh": "完全二叉树的节点个数",
       "slug": "count-complete-tree-nodes",
       "star": "☆",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "110",
       "t": "Balanced Binary Tree",
       "zh": "平衡二叉树",
       "slug": "balanced-binary-tree",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-26",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "自底向上聚合，回傳 (高度, 是否平衡)。"
        },
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "沒有提示，一次寫對。回傳 (balanced, h) tuple，左右任一不平衡就提早回傳，O(n)。fuzz 40000 組全過（含 13053 棵平衡樹）。"
        }
       ]
      },
      {
       "n": "543",
       "t": "Diameter of Binary Tree",
       "zh": "",
       "slug": "diameter-of-binary-tree",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-27",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "同招換題。卡在算邊還是算節點：左高＋右高＝經過該點的邊數。"
        },
        {
         "date": "2026-11-08",
         "kind": "閉卷",
         "level": "獨立",
         "note": "想法、複雜度 O(n)/O(h) 自己講對。AI 只提醒『左邊最長要怎麼拿、不能每個點重算高度』。用回傳 tuple (高度, 目前最大直徑) 一次後序算完，沒用全域變數；空節點高度 -1 讓邊數自然對上。20 萬組 fuzz（對照每點 BFS）0 mismatch，1 萬節點長鏈 OK。"
        }
       ]
      },
      {
       "n": "257",
       "t": "Binary Tree Paths",
       "zh": "二叉树的所有路径",
       "slug": "binary-tree-paths",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "樹上回溯（路徑）",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "用後序回傳子樹路徑清單、再在前面加 root.val 的寫法（不是回溯）。一度 WA（[1,2,3,null,null,4] 輸出 1->3->2），只畫了圖沒解釋，自己改好，fuzz 30000 組全過。主函數 res 沒用到。基石要的「由上往下帶路徑＋回溯」版本還沒寫。"
        },
        {
         "date": "2026-11-07",
         "kind": "練習",
         "level": "靠引導",
         "note": "回溯版（共用路徑、加入→遞迴→撤銷）。錯誤：AddRange vs Add、Remove(值) vs RemoveAt(位置)、在葉子沒收集、只加葉子、父節點在左右之間幫孩子刪。我用文字列出一次呼叫的 5 步順序後改好，fuzz 30000 組全過。重點：誰加的誰刪，刪在左右都走完之後。"
        },
        {
         "date": "2026-11-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "回溯版複習（11-07 靠引導寫出）。約 20 分鐘內、沒提示，fuzz 5 萬筆全過。共用 path、葉子收集時複製、自己 Add 自己 RemoveAt 都對。小地方：葉子分支 RemoveAt+return 可省成統一走到底再 RemoveAt；先收 int list 再轉字串多一輪。"
        }
       ]
      },
      {
       "n": "404",
       "t": "Sum of Left Leaves",
       "zh": "左叶子之和",
       "slug": "sum-of-left-leaves",
       "star": "☆",
       "st": "y26",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-06",
         "kind": "練習",
         "level": "有小提示",
         "note": "自己選對判斷位置（站在父節點看左孩子是否葉子）。第一版回傳 root.val 且提早 return 沒走右子樹；逐步走例子說明後改成「左葉值＋右子樹遞迴」，fuzz 30000 組全過。"
        }
       ]
      },
      {
       "n": "513",
       "t": "Find Bottom Left Tree Value",
       "zh": "找树左下角的值",
       "slug": "find-bottom-left-tree-value",
       "star": "☆",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "112",
       "t": "Path Sum",
       "zh": "路径总和",
       "slug": "path-sum",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "沒有提示，自己寫完（葉子判斷 root.val == targetSum，往下傳 targetSum - root.val），fuzz 30000 組全過。第二個 if 的 root != null 多餘。"
        }
       ]
      },
      {
       "n": "106",
       "t": "Construct Binary Tree from Inorder and Postorder Traversal",
       "zh": "从中序与后序遍历序列构造二叉树",
       "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": true,
       "base": "構造二元樹",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-01",
         "kind": "練習",
         "level": "靠引導",
         "note": "二刷閉卷，完全忘記。自己想到：根＝postorder 最後一個、四個 index 鎖範圍。卡在 postorder 怎麼切（要用左子樹的『個數』切，不是拿 inorder 的位置、也不是去 postorder 找值）。AI 多次解釋仍轉不過來，主動跳過。隔 ≥2 天先寫切片版。"
        }
       ]
      },
      {
       "n": "654",
       "t": "Maximum Binary Tree",
       "zh": "最大二叉树",
       "slug": "maximum-binary-tree",
       "star": "☆",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "617",
       "t": "Merge Two Binary Trees",
       "zh": "合并二叉树",
       "slug": "merge-two-binary-trees",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-05",
         "kind": "閉卷",
         "level": "獨立",
         "note": "一次寫對，fuzz 20000 組全過。改 root1 原地合併，遞迴回傳子樹根再接回（改結構模式）。"
        }
       ]
      },
      {
       "n": "700",
       "t": "Search in a Binary Search Tree",
       "zh": "二叉搜索树中的搜索",
       "slug": "search-in-a-binary-search-tree",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "BST 性質",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "沒有提示，一次寫對（方向正確、找到回傳節點、null 回傳 null），fuzz 30000 組全過，比對回傳的是同一個節點。"
        }
       ]
      },
      {
       "n": "98",
       "t": "Validate Binary Search Tree",
       "zh": "验证二叉搜索树",
       "slug": "validate-binary-search-tree",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-01",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "一開始把 98 和 110 搞混。AI 給反例 5→10→7→12 後，自己想到從上往下帶 (下限, 上限)。兩個坑都靠 fuzz 反例抓到：① 相等要算不合法（[0,null,1,1]）② 用 int.MinValue/MaxValue 當「沒有邊界」會撞到真的極值（[0,-2147483648]），AI 列三種解法、建議改 long。30 萬組 fuzz 0 mismatch。下次 BST 題先問：相等怎麼辦、極值怎麼辦。"
        },
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔 6 天再寫。自己講出從上往下帶 (min,max)、O(n)/O(h)。說不記得 11-01 的坑，但兩個都自己避掉：嚴格不等（相等不合法）、用 long 邊界。30 萬組 fuzz（含 int 極值、相等值）0 mismatch，1 萬節點長鏈 OK。自評「比想像中簡單」。"
        }
       ]
      },
      {
       "n": "530",
       "t": "Minimum Absolute Difference in BST",
       "zh": "二叉搜索树的最小绝对差",
       "slug": "minimum-absolute-difference-in-bst",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "501",
       "t": "Find Mode in Binary Search Tree",
       "zh": "二叉搜索树中的众数",
       "slug": "find-mode-in-binary-search-tree",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "236",
       "t": "Lowest Common Ancestor of a Binary Tree",
       "zh": "二叉树的最近公共祖先",
       "slug": "lowest-common-ancestor-of-a-binary-tree",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "LCA：後序合併",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-02",
         "kind": "練習",
         "level": "有小提示",
         "note": "忘了解法，寫之前 AI 講過 235/236 差別（後序、左右回報往上收）。bug：right 那行遞迴進 root.left（粗心型，跟 1026 Min/Max 同類）；[1,2,3] 這種小例子剛好對，AI 給反例 [1,null,2,null,3] p=2 q=3 才抓到。修正後 20 萬組 fuzz 0 mismatch。隔 ≥2 天要閉卷重寫。"
        },
        {
         "date": "2026-11-04",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "隔 2 天閉卷。① 用 left ?? right 只問到一邊（反例 [1,2,3,null,4] p=4 q=3 得 4），AI 畫圖手算。② 改成兩邊都問，但把結果寫回 root.left/root.right，會改壞輸入的樹（把 450/701 的「接回」用到查詢題上）；LeetCode 不抓，AI 實跑證明。③ 改區域變數後最後一行誤回 root.left ?? root.right。④ 最終版自己整理乾淨（去掉多餘的 p/q 配對判斷），20 萬組 fuzz 0 mismatch、樹不被改動。"
        }
       ]
      },
      {
       "n": "235",
       "t": "Lowest Common Ancestor of a Binary Search Tree",
       "zh": "二叉搜索树的最近公共祖先",
       "slug": "lowest-common-ancestor-of-a-binary-search-tree",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-02",
         "kind": "練習",
         "level": "有小提示",
         "note": "寫之前 AI 講過 235/236 差別、p q 無大小關係要寫對稱判斷。遞迴版，邏輯對；兩個打字錯（少 ||、roo.val）編譯不過，改了幾輪才存檔對。最後一行 left ?? right 是走不到的死碼（BST 值唯一，所有情況前面都處理了）。20 萬組 fuzz（含鏈狀）0 mismatch。下次閉卷寫 while 版 O(1) 空間。"
        },
        {
         "date": "2026-11-02",
         "kind": "練習",
         "level": "有小提示",
         "note": "接著寫迭代版：先 queue 版、再 while 單變數版。兩版都犯同一個錯：分岔時回傳 root 而不是 current（反例 [5,3,6,2,4,null,null,1] p=1 q=4 得 5）。AI 指出後修正，20 萬組 fuzz 0 mismatch。遞迴版也精簡成三種情況。 最終提交版：拿掉 current 直接移動 root，O(h)/O(1)。LeetCode Runtime 101～124 ms 起伏是雜訊（演算法本身 <0.001 ms），不用追。"
        },
        {
         "date": "2026-11-04",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔 2 天閉卷，AI 沒介入。寫遞迴三情況版（不是原定的 while 版）。第一行 root==p||root==q 多餘（else 已涵蓋）但無害。20 萬組 fuzz（含鏈狀）0 mismatch。 接著閉卷寫 while 版：漏了 else，迴圈內 return 每圈都執行（LeetCode 範例 p=3 q=5 得 2）。AI 畫圖手算後自己補 else，20 萬組 fuzz 0 mismatch。"
        },
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔 3 天閉卷，自己覺得忘了，但寫出最精簡的三情況遞迴版（都大往右、都小往左、否則就是 root），11-04 那行多餘的 root==p||root==q 也沒了。20 萬組 fuzz（含鏈狀、大數值）0 mismatch。"
        }
       ]
      },
      {
       "n": "701",
       "t": "Insert into a Binary Search Tree",
       "zh": "二叉搜索树中的插入操作",
       "slug": "insert-into-a-binary-search-tree",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-03",
         "kind": "練習",
         "level": "有小提示",
         "note": "二刷。一開始想「找第一個比 val 大的節點插左邊」，AI 給反例（插 0，4 的左邊已有 2）。自己修成 BST 搜尋往下走；AI 補了「走到空的位置就是插入點」並提到可用 450 的回傳子樹根。寫出遞迴版，一次對，用的正是 450 剛學的「回傳子樹根、接回父節點」。30 萬組 fuzz（含空樹、鏈狀）0 mismatch。"
        }
       ]
      },
      {
       "n": "450",
       "t": "Delete Node in a BST",
       "zh": "删除二叉搜索树中的节点",
       "slug": "delete-node-in-a-bst",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-03",
         "kind": "練習",
         "level": "靠引導",
         "note": "一刷看答案，這次等於第一次自己寫。自己做到：照 BST 大小往一邊找、沒右子樹回傳左、遞迴回傳值接回父節點、FindMin 最後改成回傳 (min, 刪掉最小後的子樹根) 而且寫對。卡住：① 以為 FindMin 回傳的是最小節點的父節點 ② 中途從 A（左子樹接到右子樹最小節點）換成 B（後繼值替代）③ 沒用 found.node 接回 root.right，反例 [1,null,2] key=1 得 [2,null,2]。AI 講了 A 的兩步、畫圖解釋為什麼要接回 root.right。挫折到想放棄，但最後自己補上 root.right = found.node 寫完。26 萬組 fuzz（0～12 節點、含刪不存在的 key）0 mismatch。11-05 後閉卷重寫，先畫圖再寫。"
        },
        {
         "date": "2026-11-05",
         "kind": "練習",
         "level": "靠引導",
         "note": "閉卷重寫第三次，未完成。方向反、右子樹 null 的情況已自己修好；卡在換值後要對右子樹遞迴 DeleteNode 刪掉最小值，試了 root.right=node 和 root.right=node.right 都錯。最後口頭給答案。11-06 再閉卷重寫。"
        },
        {
         "date": "2026-11-06",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "第四次重寫，完成。昨晚卡的「換值後對右子樹遞迴 DeleteNode 並接回」這次自己寫出來。手滑兩處：往左右走沒接回傳值、FindMin 遞迴傳 root 沒往左；指出後改好，fuzz 全過。"
        }
       ]
      },
      {
       "n": "669",
       "t": "Trim a Binary Search Tree",
       "zh": "修剪二叉搜索树",
       "slug": "trim-a-binary-search-tree",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-06",
         "kind": "練習",
         "level": "有小提示",
         "note": "沒寫過的同機制題（關 2）。自己想到「小於 low 左邊整串刪」，一開始以為要像 450 找右樹最小補上；提示「讓它消失、回傳修剪後的右子樹」後一次寫對，fuzz 30000 組全過。理解：每次剪等於 450 只有一個孩子的情況。"
        }
       ]
      },
      {
       "n": "108",
       "t": "Convert Sorted Array to Binary Search Tree",
       "zh": "将有序数组转换为二叉搜索树",
       "slug": "convert-sorted-array-to-binary-search-tree",
       "star": "⭐",
       "st": "y26",
       "d": "E",
       "hi": true,
       "base": "",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-06",
         "kind": "練習",
         "level": "靠引導",
         "note": "想法自己講對（取中間當根、左右遞迴）。第一版把 root 從外面傳進去補、mid 括號錯、左右範圍含 mid；我用文字講了「給範圍、函數內 new、左右接上、回傳」的結構後重寫。再卡在停止條件 start>=end（end 含在內，[0] 回 null）的差一錯誤，提示後改好，fuzz 20000 組全過。start==end 那行多餘但不影響。"
        }
       ]
      },
      {
       "n": "538",
       "t": "Convert BST to Greater Tree",
       "zh": "把二叉搜索树转换为累加树",
       "slug": "convert-bst-to-greater-tree",
       "star": "☆",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 8,
   "zh": "回溯",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "77",
       "t": "Combinations",
       "zh": "组合优化",
       "slug": "combinations",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "回溯模板：組合",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "216",
       "t": "Combination Sum III",
       "zh": "组合总和III",
       "slug": "combination-sum-iii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "17",
       "t": "Letter Combinations of a Phone Number",
       "zh": "电话号码的字母组合",
       "slug": "letter-combinations-of-a-phone-number",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "39",
       "t": "Combination Sum",
       "zh": "组合总和",
       "slug": "combination-sum",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-07-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "一次過，比初版更乾淨。狀態還原：sum 傳值免撤、list 傳參考要 RemoveAt。"
        }
       ]
      },
      {
       "n": "40",
       "t": "Combination Sum II",
       "zh": "组合总和II",
       "slug": "combination-sum-ii",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "回溯：同層去重",
       "r": [
        false,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-07-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同層去重 i>idx && 相鄰相等就跳過。"
        }
       ]
      },
      {
       "n": "22",
       "t": "Generate Parentheses",
       "zh": "",
       "slug": "generate-parentheses",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-07-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "剩餘 left/right 計數，兩個獨立 if 各自分岔。"
        }
       ]
      },
      {
       "n": "79",
       "t": "Word Search",
       "zh": "",
       "slug": "word-search",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "698",
       "t": "Partition to K Equal Sum Subsets",
       "zh": "",
       "slug": "partition-to-k-equal-sum-subsets",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "131",
       "t": "Palindrome Partitioning",
       "zh": "分割回文串",
       "slug": "palindrome-partitioning",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "回溯：切割",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "93",
       "t": "Restore IP Addresses",
       "zh": "复原IP地址",
       "slug": "restore-ip-addresses",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "78",
       "t": "Subsets",
       "zh": "子集",
       "slug": "subsets",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "回溯：子集",
       "r": [
        true,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-07-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "進節點就收集，一次過。"
        }
       ]
      },
      {
       "n": "90",
       "t": "Subsets II",
       "zh": "子集II",
       "slug": "subsets-ii",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "491",
       "t": "Non-decreasing Subsequences",
       "zh": "递增子序列",
       "slug": "non-decreasing-subsequences",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "46",
       "t": "Permutations",
       "zh": "全排列",
       "slug": "permutations",
       "star": "⭐",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "回溯：排列（used 陣列）",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "47",
       "t": "Permutations II",
       "zh": "全排列II",
       "slug": "permutations-ii",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "332",
       "t": "Reconstruct Itinerary",
       "zh": "重新安排行程",
       "slug": "reconstruct-itinerary",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "51",
       "t": "N-Queens",
       "zh": "N皇后",
       "slug": "n-queens",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "回溯：棋盤",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "37",
       "t": "Sudoku Solver",
       "zh": "解数独",
       "slug": "sudoku-solver",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 9,
   "zh": "貪心",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "455",
       "t": "Assign Cookies",
       "zh": "分发饼干",
       "slug": "assign-cookies",
       "star": "⭐",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "貪心入門：局部最優",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "376",
       "t": "Wiggle Subsequence",
       "zh": "摆动序列",
       "slug": "wiggle-subsequence",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "53",
       "t": "Maximum Subarray",
       "zh": "最大子序和（动态规划）",
       "slug": "maximum-subarray",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "122",
       "t": "Best Time to Buy and Sell Stock II",
       "zh": "买卖股票的最佳时机II（动态规划）",
       "slug": "best-time-to-buy-and-sell-stock-ii",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "55",
       "t": "Jump Game",
       "zh": "跳跃游戏",
       "slug": "jump-game",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "貪心：覆蓋範圍",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "45",
       "t": "Jump Game II",
       "zh": "跳跃游戏II",
       "slug": "jump-game-ii",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "1005",
       "t": "Maximize Sum Of Array After K Negations",
       "zh": "K次取反后最大化的数组和",
       "slug": "maximize-sum-of-array-after-k-negations",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "134",
       "t": "Gas Station",
       "zh": "加油站",
       "slug": "gas-station",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "135",
       "t": "Candy",
       "zh": "分发糖果",
       "slug": "candy",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "860",
       "t": "Lemonade Change",
       "zh": "柠檬水找零",
       "slug": "lemonade-change",
       "star": "☆",
       "st": "y19",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "406",
       "t": "Queue Reconstruction by Height",
       "zh": "根据身高重建队列",
       "slug": "queue-reconstruction-by-height",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "452",
       "t": "Minimum Number of Arrows to Burst Balloons",
       "zh": "用最少数量的箭引爆气球",
       "slug": "minimum-number-of-arrows-to-burst-balloons",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "貪心：區間重疊",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "435",
       "t": "Non-overlapping Intervals",
       "zh": "无重叠区间",
       "slug": "non-overlapping-intervals",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "763",
       "t": "Partition Labels",
       "zh": "划分字母区间",
       "slug": "partition-labels",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "56",
       "t": "Merge Intervals",
       "zh": "合并区间",
       "slug": "merge-intervals",
       "star": "⭐",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "738",
       "t": "Monotone Increasing Digits",
       "zh": "单调递增的数字",
       "slug": "monotone-increasing-digits",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "968",
       "t": "Binary Tree Cameras",
       "zh": "监控二叉树",
       "slug": "binary-tree-cameras",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 10,
   "zh": "動態規劃",
   "groups": [
    {
     "g": "基礎",
     "items": [
      {
       "n": "509",
       "t": "Fibonacci Number",
       "zh": "斐波那契数",
       "slug": "fibonacci-number",
       "star": "⭐",
       "st": "y19",
       "d": "E",
       "hi": false,
       "base": "DP 五部曲入門",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "70",
       "t": "Climbing Stairs",
       "zh": "爬楼梯完全背包版本",
       "slug": "climbing-stairs",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-08-10",
         "kind": "閉卷",
         "level": "獨立",
         "note": "白紙寫出滾動變數版，寫法跟舊版不同＝真的重推。"
        }
       ]
      },
      {
       "n": "746",
       "t": "Min Cost Climbing Stairs",
       "zh": "使用最小花费爬楼梯",
       "slug": "min-cost-climbing-stairs",
       "star": "☆",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-08-24",
         "kind": "閉卷",
         "level": "獨立",
         "note": "收尾 min(dp[n-1],dp[n-2]) 沒漏（上輪錯兩三次的點）。"
        }
       ]
      },
      {
       "n": "62",
       "t": "Unique Paths",
       "zh": "不同路径",
       "slug": "unique-paths",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "二維網格 DP",
       "r": [
        true,
        true,
        false
       ],
       "ev": [
        {
         "date": "2026-08-24",
         "kind": "閉卷",
         "level": "獨立",
         "note": "定義與 base case 自己填對。"
        }
       ]
      },
      {
       "n": "63",
       "t": "Unique Paths II",
       "zh": "不同路径II",
       "slug": "unique-paths-ii",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "343",
       "t": "Integer Break",
       "zh": "整数拆分",
       "slug": "integer-break",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "96",
       "t": "Unique Binary Search Trees",
       "zh": "不同的二叉搜索树",
       "slug": "unique-binary-search-trees",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "背包 Knapsack",
     "items": [
      {
       "n": "416",
       "t": "Partition Equal Subset Sum",
       "zh": "分割等和子集",
       "slug": "partition-equal-subset-sum",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "0-1 背包",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "1049",
       "t": "Last Stone Weight II",
       "zh": "最后一块石头的重量II",
       "slug": "last-stone-weight-ii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "494",
       "t": "Target Sum",
       "zh": "目标和",
       "slug": "target-sum",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "474",
       "t": "Ones and Zeroes",
       "zh": "一和零",
       "slug": "ones-and-zeroes",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "518",
       "t": "Coin Change II",
       "zh": "零钱兑换II",
       "slug": "coin-change-ii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "完全背包",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "377",
       "t": "Combination Sum IV",
       "zh": "组合总和Ⅳ",
       "slug": "combination-sum-iv",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "322",
       "t": "Coin Change",
       "zh": "零钱兑换",
       "slug": "coin-change",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "279",
       "t": "Perfect Squares",
       "zh": "完全平方数",
       "slug": "perfect-squares",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "139",
       "t": "Word Break",
       "zh": "单词拆分",
       "slug": "word-break",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "打家劫舍 House Robber",
     "items": [
      {
       "n": "198",
       "t": "House Robber",
       "zh": "打家劫舍",
       "slug": "house-robber",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "選／不選 DP",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-10-24",
         "kind": "閉卷",
         "level": "獨立",
         "note": "停 13 天後 drill。"
        }
       ]
      },
      {
       "n": "213",
       "t": "House Robber II",
       "zh": "打家劫舍II",
       "slug": "house-robber-ii",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "337",
       "t": "House Robber III",
       "zh": "打家劫舍III",
       "slug": "house-robber-iii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "股票 Stock",
     "items": [
      {
       "n": "121",
       "t": "Best Time to Buy and Sell Stock",
       "zh": "买卖股票的最佳时机",
       "slug": "best-time-to-buy-and-sell-stock",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "股票狀態機 DP",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode Sliding Window 測驗，本輪未給解題提示。自行維護最低買入價的索引與目前最大利潤。C# 原檔通過 87,380 組窮舉、10 萬組隨機暴力對拍，以及 2 組長度 100,000 的邊界測試。"
        }
       ]
      },
      {
       "n": "123",
       "t": "Best Time to Buy and Sell Stock III",
       "zh": "买卖股票的最佳时机III",
       "slug": "best-time-to-buy-and-sell-stock-iii",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "188",
       "t": "Best Time to Buy and Sell Stock IV",
       "zh": "买卖股票的最佳时机IV",
       "slug": "best-time-to-buy-and-sell-stock-iv",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "309",
       "t": "Best Time to Buy and Sell Stock with Cooldown",
       "zh": "最佳买卖股票时机含冷冻期",
       "slug": "best-time-to-buy-and-sell-stock-with-cooldown",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "714",
       "t": "Best Time to Buy and Sell Stock with Transaction Fee",
       "zh": "买卖股票的最佳时机含手续费（动态规划）",
       "slug": "best-time-to-buy-and-sell-stock-with-transaction-fee",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "子序列 Subsequence",
     "items": [
      {
       "n": "300",
       "t": "Longest Increasing Subsequence",
       "zh": "最长上升子序列",
       "slug": "longest-increasing-subsequence",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "子序列 DP（單序列）",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "674",
       "t": "Longest Continuous Increasing Subsequence",
       "zh": "最长连续递增序列",
       "slug": "longest-continuous-increasing-subsequence",
       "star": "☆",
       "st": "none",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "718",
       "t": "Maximum Length of Repeated Subarray",
       "zh": "最长重复子数组",
       "slug": "maximum-length-of-repeated-subarray",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "1143",
       "t": "Longest Common Subsequence",
       "zh": "最长公共子序列",
       "slug": "longest-common-subsequence",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "子序列 DP（雙序列）",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "1035",
       "t": "Uncrossed Lines",
       "zh": "不相交的线",
       "slug": "uncrossed-lines",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "392",
       "t": "Is Subsequence",
       "zh": "判断子序列",
       "slug": "is-subsequence",
       "star": "⭐",
       "st": "y19",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "115",
       "t": "Distinct Subsequences",
       "zh": "不同的子序列",
       "slug": "distinct-subsequences",
       "star": "☆",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "583",
       "t": "Delete Operation for Two Strings",
       "zh": "两个字符串的删除操作",
       "slug": "delete-operation-for-two-strings",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "72",
       "t": "Edit Distance",
       "zh": "编辑距离",
       "slug": "edit-distance",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "647",
       "t": "Palindromic Substrings",
       "zh": "回文子串",
       "slug": "palindromic-substrings",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "回文／區間 DP",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "516",
       "t": "Longest Palindromic Subsequence",
       "zh": "最长回文子序列",
       "slug": "longest-palindromic-subsequence",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 11,
   "zh": "單調堆疊",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "1475",
       "t": "Final Prices With a Special Discount in a Shop",
       "zh": "",
       "slug": "final-prices-with-a-special-discount-in-a-shop",
       "star": "☆",
       "st": "y26",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-16",
         "kind": "練習",
         "level": "獨立",
         "note": "單調堆疊 Easy 暖身。只解釋題意，沒有演算法提示；自己用 stack 存 index，遇到第一個較小或相等價格就結算折扣，並用 i-- 讓同一個價格繼續處理前面的 index。20 萬組隨機測試對照 O(n²) 暴力解，0 mismatch。"
        }
       ]
      },
      {
       "n": "739",
       "t": "Daily Temperatures",
       "zh": "每日温度",
       "slug": "daily-temperatures",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "單調棧",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-15",
         "kind": "練習",
         "level": "有小提示",
         "note": "Stack 章單調堆疊。自己想到單調堆疊（後一天檢查前一天），原本放溫度、算不出天數；問 agent 才知道堆疊放 index。寫法：當天比 top 大就 pop 並填答案、i-- 重比。20 萬組 fuzz 0 錯。要隔天閉卷重寫。"
        },
        {
         "date": "2026-11-16",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode Stack 測驗。隔天閉卷重寫，沒有提示；stack 正確保存 index，當天溫度較高就 pop、填入 index 距離，並用 i-- 讓同一天繼續結算前面的 index。20 萬組隨機溫度陣列對照 O(n²) 暴力解，0 mismatch。"
        }
       ]
      },
      {
       "n": "496",
       "t": "Next Greater Element I",
       "zh": "下一个更大元素I",
       "slug": "next-greater-element-i",
       "star": "⭐",
       "st": "grad",
       "d": "E",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-15",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Stack 章單調堆疊，739 之後換題。想法自己講出：先對 nums2 用單調堆疊算每個數的下一個更大值存 dict，再用 nums1 查表、查不到給 -1。一次過，20 萬組 fuzz 0 錯。"
        }
       ]
      },
      {
       "n": "503",
       "t": "Next Greater Element II",
       "zh": "下一个更大元素II",
       "slug": "next-greater-element-ii",
       "star": "☆",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-15",
         "kind": "練習",
         "level": "靠引導",
         "note": "Stack 章單調堆疊（環狀版）。第一輪照 496 寫對；方向「處理最後 stack 剩下的」自己想到，但剩下的拿來彼此比 index → 無窮迴圈（反例 [3,3]）。「從 nums[0] 正序再掃一次去比」是我講的。之後內層找到答案沒 break、被蓋回 -1（反例 [3,1]）。修完 fuzz 0 錯。卡點：環狀＝剩下的要回頭跟陣列開頭比。隔 ≥2 天閉卷重寫。"
        },
        {
         "date": "2026-11-17",
         "kind": "閉卷",
         "level": "獨立",
         "note": "上次靠引導的環狀，這次自己想：先跑一次單調棧，殘留在棧裡的再從 nums[0] 線性找第一個比它大的。fuzz 20 萬筆全過。正確但最壞 O(n²)（全部相同時每個殘留都掃整個陣列，n=1e5 跑 4.7 秒；題目 n≤1e4 所以會 AC）。"
        },
        {
         "date": "2026-11-17",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "優化到 O(n)：第二輪再跑一次單調棧，只 pop 不 push。提示：我指出瓶頸是「每個殘留元素各自從頭掃」，使用者自己想到再跑一次單棧。bug：pop 後寫到 nums[pop] 而不是 ans[pop]，反例 [2,1]。fuzz 20 萬筆全過，全相同 n=1e5 1ms。"
        }
       ]
      },
      {
       "n": "901",
       "t": "Online Stock Span",
       "zh": "",
       "slug": "online-stock-span",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "42",
       "t": "Trapping Rain Water",
       "zh": "接雨水",
       "slug": "trapping-rain-water",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "84",
       "t": "Largest Rectangle in Histogram",
       "zh": "柱状图中最大的矩形",
       "slug": "largest-rectangle-in-histogram",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 12,
   "zh": "圖論",
   "groups": [
    {
     "g": "A. 核心",
     "items": [
      {
       "n": "200",
       "t": "Number of Islands",
       "zh": "",
       "slug": "number-of-islands",
       "star": "⭐",
       "st": "grad",
       "d": "M",
       "hi": false,
       "base": "網格 DFS／BFS（flood fill）",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-09-03",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "兩個粗心 bug：迴圈條件誤用外層 i、邊界檢查用 j 存取用 y。AI 只指位置。"
        },
        {
         "date": "2026-10-11",
         "kind": "冷測",
         "level": "獨立",
         "note": "停 5 週後重寫，題意忘了、AI 只重述題目。BFS＋方向陣列，一次寫對、零 bug。"
        }
       ]
      },
      {
       "n": "695",
       "t": "Max Area of Island",
       "zh": "",
       "slug": "max-area-of-island",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "130",
       "t": "Surrounded Regions",
       "zh": "",
       "slug": "surrounded-regions",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "417",
       "t": "Pacific Atlantic Water Flow",
       "zh": "",
       "slug": "pacific-atlantic-water-flow",
       "star": "☆",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "994",
       "t": "Rotting Oranges",
       "zh": "",
       "slug": "rotting-oranges",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "多源 BFS",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      }
     ]
    },
    {
     "g": "B. 經典",
     "items": [
      {
       "n": "207",
       "t": "Course Schedule",
       "zh": "",
       "slug": "course-schedule",
       "star": "⭐",
       "st": "y26",
       "d": "M",
       "hi": false,
       "base": "拓撲排序",
       "r": [
        false,
        true,
        false
       ],
       "ev": []
      },
      {
       "n": "210",
       "t": "Course Schedule II",
       "zh": "",
       "slug": "course-schedule-ii",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "547",
       "t": "Number of Provinces",
       "zh": "",
       "slug": "number-of-provinces",
       "star": "⭐",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "並查集",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "684",
       "t": "Redundant Connection",
       "zh": "",
       "slug": "redundant-connection",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "127",
       "t": "Word Ladder",
       "zh": "",
       "slug": "word-ladder",
       "star": "⭐",
       "st": "none",
       "d": "H",
       "hi": false,
       "base": "BFS 最短路",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "743",
       "t": "Network Delay Time",
       "zh": "",
       "slug": "network-delay-time",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "Dijkstra 最短路",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "787",
       "t": "Cheapest Flights Within K Stops",
       "zh": "",
       "slug": "cheapest-flights-within-k-stops",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 13,
   "zh": "排序",
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "912",
       "t": "Sort an Array",
       "zh": "",
       "slug": "sort-an-array",
       "star": "⭐",
       "st": "y19",
       "d": "M",
       "hi": true,
       "base": "手寫排序（merge／quick）",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "75",
       "t": "Sort Colors",
       "zh": "",
       "slug": "sort-colors",
       "star": "☆",
       "st": "y19",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        true,
        false,
        false
       ],
       "ev": []
      },
      {
       "n": "148",
       "t": "Sort List",
       "zh": "",
       "slug": "sort-list",
       "star": "☆",
       "st": "none",
       "d": "M",
       "hi": false,
       "base": "",
       "r": [
        false,
        false,
        false
       ],
       "ev": []
      }
     ]
    }
   ]
  },
  {
   "no": 14,
   "zh": "冷測・清單外",
   "extra": true,
   "groups": [
    {
     "g": "",
     "items": [
      {
       "n": "21",
       "t": "Merge Two Sorted Lists",
       "zh": "",
       "slug": "merge-two-sorted-lists",
       "d": "E",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "沒有任何提示，自己寫完。做法：選頭較小的那條當主串，把另一條的節點逐個插進主串的 prev/curr 之間；不用 dummy。使用者覺得這題對自己很難、寫得辛苦。200,000 組隨機（含空串、重複值）測試全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "33",
       "t": "Search in Rotated Sorted Array",
       "zh": "",
       "slug": "search-in-rotated-sorted-array",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-25",
         "kind": "練習",
         "level": "靠引導",
         "note": "NeetCode Binary Search 測驗，舊題重寫。起初直接依 nums[mid] 與 target 大小移動，未先判斷有序半邊；也曾漏掉 mid 命中、同輪用兩個獨立 if 同時移動左右界。AI 先用最小反例逐項指出，後改為完整引導：先以 nums[left] <= nums[mid] 判斷左半有序，再用端點範圍決定 target 是否在該半；右半分支最後將 nums[mid] < target 誤寫成 >，經直接指出修正。C# 編譯通過，30 萬組隨機嚴格遞增旋轉陣列（含存在與不存在的 target）0 mismatch。本輪不算獨立完成。"
        },
        {
         "date": "2026-11-26",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "隔天閉卷。主架構自己寫出：mid 命中、判有序半邊、target 在有序半範圍內就進去否則去另一半，兩半的範圍條件都對。bug 兩個：① 判左半有序用 nums[l]<nums[m]，l==m 時誤進右半，反例 [3,1] t=1，我帶手算指出等號問題 ② 迴圈後回 nums[l]==target 會越界，反例 [0] t=-1，我說明走出迴圈即沒找到。改完 fuzz 30 萬筆 0 mismatch。"
        },
        {
         "date": "2026-11-26",
         "kind": "練習",
         "level": "有小提示",
         "note": "同日第二次重寫。範圍條件、等號、return -1 都對；bug 是把 nums[m]==target 放進左半分支，走右半時漏檢命中，反例 [2,0,1] t=0，我帶手算指出位置。改回迴圈開頭後與前版相同（fuzz 30 萬筆 0 mismatch）。"
        },
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "距上次 6 天，本輪獨立重寫。長度 1～32 的所有旋轉位置及 10 萬組隨機測試，結果均與線性搜尋一致。"
        },
        {
         "date": "2026-12-06",
         "kind": "閉卷",
         "level": "獨立",
         "note": "到期閉卷重寫，作答前未給提示。C# 原檔與線性搜尋對拍 123,942 組全過，涵蓋小陣列所有旋轉位置、10 萬組隨機測試與長度 5,000 的邊界測試。"
        },
        {
         "date": "2026-12-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題第三次到期閉卷（3/3，距上次 7 天），從難題清單畢業。先判哪半有序（nums[l] <= nums[m] 等號歸左），再看 target 是否落在有序那半的端點範圍內。1,161,000 組（長度 1～9、所有旋轉位置、命中與不命中的 target）測試全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "34",
       "t": "Find First and Last Position of Element in Sorted Array",
       "zh": "",
       "slug": "find-first-and-last-position-of-element-in-sorted-array",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-18",
         "kind": "閉卷",
         "level": "獨立",
         "note": "兩次二分：找左界 >= 時 right=mid-1、回 left；找右界 <= 時 left=mid+1、回 right。找左界後檢查 left 越界或不等於 target 就回 [-1,-1]。下半部第一版錯（輸出 [5,4]），自己改對，沒看反例。fuzz 30 萬筆全過（含空陣列）。 之後改寫成一個「第一個 >= x」函式呼叫兩次（target、target+1 再減 1），fuzz 30 萬筆全過。"
        },
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "重寫，用同一個函式找 target 和 target+1 的左界。本輪只確認題意。C# 原檔與線性搜尋比對 10 萬組全過，含空陣列、重複值與 10 萬個相同元素。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "35",
       "t": "Search Insert Position",
       "zh": "",
       "slug": "search-insert-position",
       "d": "E",
       "st": "grad",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-17",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "想法階段兩次說找不到時 left 停在「插入位置前一格」、一次說找到回 mid-1；我給 [1,3] target=2/3 讓他自己走，改成找到回 mid、找不到回 left。程式一次就對，fuzz 30 萬筆全過。複雜度 O(log n)/O(1) 答對。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "36",
       "t": "Valid Sudoku",
       "zh": "",
       "slug": "valid-sudoku",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-13",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode A&H。想法：列、行、小九宮格各一組 HashSet，一次走完 81 格；小格編號 i/3*3+j/3（寫了多餘的 <3 判斷，結果仍正確）。fuzz 20 萬筆全過，一次就對。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "49",
       "t": "Group Anagrams",
       "zh": "",
       "slug": "group-anagrams",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-09-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "計數法建 key。"
        },
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "沒先講想法直接寫，一次寫對（含空字串），fuzz 10 萬組全過。key＝26 格字母計數用 # 串起來（O(k) 建 key，比排序 O(k log k) 好）。複雜度答 O(n)/O(n) 不精確：應為 O(n·k) 時間、O(n·k) 空間，k＝最長字串長度。小地方：ContainsKey 後的 `?? new List` 多餘、可用 TryGetValue；回傳可直接 dict.Values。"
        },
        {
         "date": "2026-11-12",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode A&H 章節重測（距 11-11 一天）。一次 AC，fuzz 10 萬組全過。昨天提的小地方都改了：拿掉多餘的 ?? new List、直接回 dict.Values。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "69",
       "t": "Sqrt(x)",
       "zh": "",
       "slug": "sqrtx",
       "d": "E",
       "st": "y26",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-18",
         "kind": "練習",
         "level": "有小提示",
         "note": "Binary Search 邊界加練。AI 只在作答前提醒平方計算要注意溢位；使用者自行寫出閉區間二分，命中平方數就回 mid，否則結束後回 right（最大的平方不超過 x 的整數）。固定極值與 30 萬組隨機測試 0 mismatch。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "74",
       "t": "Search a 2D Matrix",
       "zh": "",
       "slug": "search-a-2d-matrix",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-19",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode Binary Search 測驗。兩次二分：先對每列第一個數找「最後一個 <= target 的列」（回 right，<0 就 false），再在該列二分。一次就對，fuzz 30 萬筆全過。複雜度 O(log m + log n)＝O(log mn)、O(1)。 之後改寫成攤平一次二分（列＝mid/n、行＝mid%n；為什麼除 n 是問來的），fuzz 30 萬筆全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "100",
       "t": "Same Tree",
       "zh": "",
       "slug": "same-tree",
       "d": "E",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "結構一開始就對（兩邊都 null 回 true、左右遞迴 &&）。卡在用 p == q 比較（C# 比的是參考不是值），指出後改成兩邊非 null 且 val 相等，fuzz 30000 組全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "105",
       "t": "Construct Binary Tree from Preorder and Inorder Traversal",
       "zh": "",
       "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
       "d": "M",
       "st": "y26",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-09",
         "kind": "練習",
         "level": "有小提示",
         "note": "未完成，先欠著（晚上補）。一開始以為中序倒數第二個是右樹根；提示後知道前序第一個是根。寫出來只有頂層用前序找根，子樹改成取中序 mid（套 108），[1,2,3]/[3,2,1] WA。卡在：每個子樹的根要從『該子樹那段前序』拿，左子樹節點數由中序切點算出。"
        },
        {
         "date": "2026-11-09",
         "kind": "練習",
         "level": "靠引導",
         "note": "晚上補寫仍未完成，明天再寫。停止條件改了三版（start<end → 加 start==end → start>end）才對，fuzz 反例依序 [1]（stack overflow）、[1]（回 null）、[2,1]/[1,2]（回 null）。結構問題：只用一組 start/end 同時當 preorder 和 inorder 的範圍。口頭演算法自己講對（preorder 頭＝根 → inorder 算左邊幾個 k → 回 preorder 切），但不懂『同一子樹在兩陣列長度一樣、起點不一樣』。AI 用表格逐層列 pre/in 位置後理解。建議明天先寫切片版（傳小陣列，不用 index）。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "125",
       "t": "Valid Palindrome",
       "zh": "",
       "slug": "valid-palindrome",
       "d": "E",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Two Pointers 章 NeetCode 測驗。題意要 AI 解釋（只留字母和數字、忽略大小寫，數字也算），解法沒給提示。三版：① 比完沒移動 left/right（\"aa\" 無窮迴圈）② 改用 for i，交叉後還繼續比（\"a.a\" 回 false）③ 改回 while(left<right)，跳過無效字元、比完兩邊各移一格，全 ASCII 可印字元 fuzz 0 mismatch。只靠反例改。使用者：『這一題好搞人』。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "128",
       "t": "Longest Consecutive Sequence",
       "zh": "",
       "slug": "longest-consecutive-sequence",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-11",
         "kind": "練習",
         "level": "靠引導",
         "note": "07-30 寫過（TLE 一次後 AC）。這次 HashSet 自己想到，但兩版都是每個數往後數 O(n²)（第二版只改上限、沒改起點）。關鍵「x-1 在 set 裡就跳過、只從串頭數」是我直接講的。第三版 fuzz 10 萬組全過、10 萬連續數 4ms。使用者自評：忘記可以往前看、想複雜了。小地方：hashset.ToArray 多餘，可直接 foreach set。進難題清單。"
        },
        {
         "date": "2026-11-12",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題清單隔天重寫（1/3）。一次寫對：外層直接跑 set、x-1 在 set 就跳過、只從串頭往後數。昨天的小地方（ToArray 多餘）也改掉了。fuzz 10 萬組全過、10 萬連續數 3ms。"
        },
        {
         "date": "2026-11-12",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日晚上再寫一次（早上 10:33 已閉卷獨立），只算短期記憶，難題進度仍是 1/3，下次照排 11-15。一次寫對：外層跑 set、x-1 在 set 就跳過、從串頭往後數。30 萬組 fuzz 0 mismatch、20 萬數 1ms。值域 ±1e9 所以 i++ 溢位不會發生。"
        },
        {
         "date": "2026-11-15",
         "kind": "閉卷",
         "level": "獨立",
         "note": "難題複習。外層跑 set、x-1 在 set 就跳過，只從串頭往後數；20 萬組 fuzz 0 錯，10 萬長連續串 2ms。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "153",
       "t": "Find Minimum in Rotated Sorted Array",
       "zh": "",
       "slug": "find-minimum-in-rotated-sorted-array",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        true,
        true
       ],
       "ev": [
        {
         "date": "2026-11-23",
         "kind": "練習",
         "level": "靠引導",
         "note": "NeetCode Binary Search 測驗，舊題重寫。起初想用左右端大小判斷方向，AI 用 [4,5,6,7,0,1,2] 引導改成只比較 mid 與 right，並直接說明 mid>right 時排除 mid 往右、否則 mid 仍可能是答案所以必須保留。第一版又多加 nums[left]>nums[mid] 的條件，且把右界寫成 mid-1；反例 [3,1,2] 會丟掉正是答案的 mid，AI 指出兩處後修正。編譯 0 warning、30 萬組隨機旋轉嚴格遞增陣列 fuzz 0 mismatch。卡點：移動邊界前沒有先判斷 mid 是否已確定不可能是答案；沒有證明就不能用 ±1 越過它。"
        },
        {
         "date": "2026-11-24",
         "kind": "閉卷",
         "level": "獨立",
         "note": "重寫時自行決定何時保留 mid。依程式邏輯檢查 5,050 組旋轉位置，全過；時間與空間複雜度答對。"
        },
        {
         "date": "2026-11-25",
         "kind": "練習",
         "level": "獨立",
         "note": "到期前主動重寫，本輪無解法提示。依程式邏輯檢查長度 1～100 的所有旋轉位置，5,050 組通過。11-27 照原排程閉卷驗證。"
        },
        {
         "date": "2026-11-30",
         "kind": "閉卷",
         "level": "靠引導",
         "note": "到期後閉卷重寫（距上次 5 天）。第一版拿 nums[l] 和 nums[m] 比，右界寫 mid-1，反例 [2,1]。第二版加了跟 nums[r] 比的兩個分支（是對的），但留著 nums[m]<nums[l] 時 l=m+1 的分支，反例 [3,1,2]。AI 直接說刪掉第一個分支；使用者表示看不懂 AI 的說明，最後自己寫成 nums[m]>nums[r] 時 l=m+1、否則 r=m。所有旋轉位置（長度 1～100）＋20 萬筆隨機測試 0 mismatch。複雜度沒講。卡點：開頭沿用 33 的 nums[l]<=nums[m]，兩題互相干擾。使用者這題做得很挫折。"
        },
        {
         "date": "2026-12-01",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天到期重寫，本輪未給解題提示。Neovim 的 C# 原檔編譯通過，101001 組旋轉陣列測試全過。"
        },
        {
         "date": "2026-12-04",
         "kind": "閉卷",
         "level": "獨立",
         "note": "到期重寫，距上次 3 天，本輪未給解題提示。C# 原檔通過 102,083 組測試，包含檔內舊反例、長度 1～64 的所有旋轉位置、10 萬組隨機對拍與最大長度測試。難題複習 2/3，下次 12-11。"
        },
        {
         "date": "2026-12-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "到期重寫，距上次 7 天，本輪未給解題提示。C# 原檔通過 102,083 組測試，含舊反例、長度 1～64 的全部旋轉位置、10 萬組隨機對拍及兩組長度 5,000 的測試。難題複習 3/3，畢業。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "162",
       "t": "Find Peak Element",
       "zh": "",
       "slug": "find-peak-element",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-24",
         "kind": "練習",
         "level": "靠引導",
         "note": "初版比較左鄰時越界，後續移動邊界也曾卡住或丟掉峰。經引導比較右鄰並釐清上坡與下坡的更新方向；使用者回報完成。"
        },
        {
         "date": "2026-11-25",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天閉卷重寫，本輪未給提示。比較 mid 與右鄰，範圍收斂後回傳索引。依此邏輯窮舉長度 1～9 的 511 種坡向組合，皆回傳合法峰值。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "167",
       "t": "Two Sum II - Input Array Is Sorted",
       "zh": "",
       "slug": "two-sum-ii-input-array-is-sorted",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-14",
         "kind": "閉卷",
         "level": "獨立",
         "note": "Two Pointers 章 NeetCode 測驗（Hard 跳過後的最後一題）。只問題意（保證唯一解、1-based），一次寫對：兩頭夾，和太大 right--、太小 left++。fuzz 0 mismatch。複雜度 O(n)/O(1) 正確。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "199",
       "t": "Binary Tree Right Side View",
       "zh": "",
       "slug": "binary-tree-right-side-view",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode 樹章。2019 寫過、2026 第一次。102 層序骨架，每層開始前用 queue.Last() 取這層最右邊。Last() 是 LINQ、會掃整個 queue，但 queue 當下剛好是一層，總共仍 O(n)。20 萬組 fuzz 0 mismatch。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "217",
       "t": "Contains Duplicate",
       "zh": "",
       "slug": "contains-duplicate",
       "d": "E",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-11",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode A&H 測驗暖身（2019-08 寫過）。HashSet.Add 回 false 就 true，一次寫對，標準解。O(n)/O(n)，沒先講。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "230",
       "t": "Kth Smallest Element in a BST",
       "zh": "",
       "slug": "kth-smallest-element-in-a-bst",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-08",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode 樹章收尾。2019 寫過、2026 第一次。中序遍歷＋List 收前 k 個、滿了就不往右走（提早停）。自己覺得解法奇怪，其實就是中序＋提早結束，List 只當計數器用。沒先講想法/複雜度就直接寫。20 萬組 fuzz 0 mismatch，1 萬節點長鏈 OK。時間 O(h+k)、空間 O(h+k)。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "451",
       "t": "Sort Characters By Frequency",
       "zh": "",
       "slug": "sort-characters-by-frequency",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-12",
         "kind": "冷測",
         "level": "有小提示",
         "note": "陣列冷題清單第 2 題（沒寫過）。想法自己講對：計數＋bucket sort（次數當索引）再組字串。過程：①最後迴圈 i++ 寫成往上 → 任何輸入越界（給反例 \"a\"）②修好後正確但 map 存整串 string 用 += → 50 萬同字母 20 秒，O(n²)（我提示 += 每次複製、問「需要存整串嗎」）③改存次數＋StringBuilder，編譯錯 4 個（?? 用在 int、殘留變數 m、沒 ToString）④bucket 索引寫成 map.Length → 越界 ⑤bucket[map[i]] 過：10 萬組正確、50 萬字元 6ms。複雜度 O(n)/O(n) 沒講。跨 11-11 晚～11-12 早。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "540",
       "t": "Single Element in a Sorted Array",
       "zh": "",
       "slug": "single-element-in-a-sorted-array",
       "d": "M",
       "st": "y26",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-24",
         "kind": "練習",
         "level": "有小提示",
         "note": "自行想到用索引奇偶判斷配對。看到反例後保留 mid 並補上奇數位分支。最後精簡邊界判斷。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "572",
       "t": "Subtree of Another Tree",
       "zh": "",
       "slug": "subtree-of-another-tree",
       "d": "E",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-08",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "NeetCode 樹章收尾。想法自己講對（走訪每個節點當起點＋same tree 比較）；複雜度先講 O(n)，AI 給『全是 1、只有最底形狀不同』的例子後改成 O(m×n)。主函式用迭代前序（stack）、IsSame 遞迴。30 萬組 fuzz 0 mismatch。小瑕疵：一開始先 Push(root) 又拿 current=root，root 會在最後被 pop 再走一次，整棵樹大約掃兩遍——結果對但多做一倍。nvim 中途被關，靠 swap 救回。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "658",
       "t": "Find K Closest Elements",
       "zh": "",
       "slug": "find-k-closest-elements",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-25",
         "kind": "練習",
         "level": "靠引導",
         "note": "先自行用二分找插入點，再從兩側選數；依提示修正候選、平手及邊界。第二版在引導下改為二分窗口起點，理解右界為 n-k，完成後小陣列對照通過。"
        },
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "靠引導",
         "note": "距上次 7 天，閉卷重寫。想不起做法，先自己提出兩頭往內縮的雙指針（方向對，沒寫）；使用者要求先講二分，二分窗口起點、比 arr[m] 與 arr[m+k] 由 AI 講解。寫的時候錯：距離跟 k 比、比 arr[r]／arr[r+k]（越界）、r=m-1、只回一個數，依行號指出後改正；最後用 Math.Abs，反例 [0,0,0,1] k=1 x=2，改成 x-arr[m] 對 arr[m+k]-x 不取絕對值。最終版 30 萬組 fuzz 0 mismatch。卡點：起點是索引不是值、為何 l=m+1 可丟 m、絕對值看不出在 x 哪側。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "735",
       "t": "Asteroid Collision",
       "zh": "",
       "slug": "asteroid-collision",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-03",
         "kind": "閉卷",
         "level": "獨立",
         "note": "陌生 Medium，只釐清碰撞規則，自己提出 stack 並寫完。撞掉棧頂時以 i-- 讓當前小行星繼續碰撞，10 萬組隨機測試與逐次碰撞模擬一致。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "852",
       "t": "Peak Index in a Mountain Array",
       "zh": "",
       "slug": "peak-index-in-a-mountain-array",
       "d": "M",
       "st": "grad",
       "r": [
        true,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-25",
         "kind": "閉卷",
         "level": "獨立",
         "note": "二分換皮題（同 162），沒看過、零提示。l<r，arr[m]>arr[m+1] 時 r=m 保留 mid、否則 l=m+1，回 l。一次就對，fuzz 30 萬筆 0 mismatch。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "853",
       "t": "Car Fleet",
       "zh": "",
       "slug": "car-fleet",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-16",
         "kind": "練習",
         "level": "靠引導",
         "note": "Stack 章 NeetCode 測驗，原本當冷測（11-15 深夜、已練 9 小時）。自己想到：(target-position)/speed＝各自抵達時間、車隊頭放 stack；處理順序與先按位置排列是引導得到的。最終用 bucket 依位置由近到遠掃，stack 保存車隊頭；釐清距離÷速度是抵達時間、後車時間 <= 前車時間才會合併，並改用 double 除法。20 萬組隨機測試對照排序標準解，0 mismatch。"
        },
        {
         "date": "2026-11-16",
         "kind": "閉卷",
         "level": "獨立",
         "note": "同日 NeetCode 再次重寫，作答途中沒有提示。自行用 bucket 依位置由近到遠處理，double 計算抵達時間，後車時間 <= 前車隊時間就合併，否則 push 成新車隊。20 萬組隨機測試對照排序標準解，0 mismatch。同日重寫只算短期驗收，仍需間隔後才能證明留存。"
        },
        {
         "date": "2026-11-18",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔 2 天閉卷。沒用排序，改用 position 當 index 開 bucket（位置不重複且 < target），從靠終點往回掃，到達時間 <= 棧頂就併入、否則 push。fuzz 30 萬筆全過。bucket 版時間 O(n + target)，空間 O(target)。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "875",
       "t": "Koko Eating Bananas",
       "zh": "",
       "slug": "koko-eating-bananas",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-19",
         "kind": "閉卷",
         "level": "有小提示",
         "note": "NeetCode Binary Search 測驗。自行想到對每小時吃香蕉速度做二分，每個速度加總 ceil(pile/k) 時數；超時往右、能完成就往左找最小速度，核心方向正確。第一版把 left 設成最小堆，反例單堆 312884470、h=312884469 時漏掉速度 2；AI 指出速度下界應為 1，並提醒 total 用 long。修正後固定案例與 30 萬組隨機測試對照暴力解 0 mismatch。"
        },
        {
         "date": "2026-11-20",
         "kind": "閉卷",
         "level": "獨立",
         "note": "隔天閉卷重寫。left=1、right=最大堆、能完成就往左回 left，方向都對。bug：sum 用 int 溢位，反例三堆各約 9.5 億、h≈9.9 億，預期 3 得 1；自己改成 long。fuzz 20 萬筆（含大數）全過。上次同樣被提醒 long，這次仍漏。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "1026",
       "t": "Maximum Difference Between Node and Ancestor",
       "zh": "",
       "slug": "maximum-difference-between-node-and-ancestor",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-01",
         "kind": "冷測",
         "level": "有小提示",
         "note": "想法自己想出：後序回傳 (子樹 min, max, 子樹內答案)。max 那行誤寫 Math.Min（粗心型），空節點哨兵 int.MinValue 相減溢位。AI 給最小反例 [0,1]。子樹答案往上傳是自己補的。20 萬組 fuzz 0 mismatch。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "1338",
       "t": "Reduce Array Size to The Half",
       "zh": "",
       "slug": "reduce-array-size-to-the-half",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-12",
         "kind": "冷測",
         "level": "獨立",
         "note": "陣列冷題清單第 4 題（沒寫過）。沒講想法直接寫，零提示、一次寫對：dict 計次數 → 次數當索引做 bucket（沿用 451 的招）→ 從最大次數往下貪心扣，扣到 ≤ 一半就回傳。fuzz 20 萬組全過、10 萬全不同 3ms。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "1347",
       "t": "Minimum Number of Steps to Make Two Strings Anagram",
       "zh": "",
       "slug": "minimum-number-of-steps-to-make-two-strings-anagram",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-12",
         "kind": "冷測",
         "level": "有小提示",
         "note": "陣列冷題清單第 1 題（沒寫過）。一開始不確定「最少」在哪、只想看 t 有 s 沒有的字元；我用範例 1 指出要比次數不是比有沒有，之後自己講出「每個字母多出來的加總」。一次寫對：int[26] s 加 t 減、加總正數，fuzz 20 萬組全過。加的是正數（s 比 t 多）而我講的是 t 多出來的，兩者相等因為等長——沒說明。複雜度 O(n)/O(1) 沒講。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "1448",
       "t": "Count Good Nodes in Binary Tree",
       "zh": "",
       "slug": "count-good-nodes-in-binary-tree",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-07",
         "kind": "閉卷",
         "level": "獨立",
         "note": "NeetCode 樹章，從沒寫過（關 2：同 1026 的「往下帶路徑最大值」）。只問了題意，想法、>= 條件、O(n)/O(h) 都自己講對，一次寫對。用 int.MinValue 當初始最大值（只拿來比較、不相減，所以沒有 1026/98 的溢位坑）。20 萬組 fuzz＋10 萬節點長鏈 0 mismatch。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "1456",
       "t": "Maximum Number of Vowels in a Substring of Given Length",
       "zh": "",
       "slug": "maximum-number-of-vowels-in-a-substring-of-given-length",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-12-02",
         "kind": "閉卷",
         "level": "獨立",
         "note": "陌生 Medium。只釐清母音和題意，自己寫出固定長度滑窗，使用者回報提交通過。C# 原檔與暴力解對拍 10 萬組全過。 12-03 整理同一解法：以左右索引計算視窗長度，改用 IsVowel 直接判斷母音。新版再與暴力解對拍 10 萬組全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      },
      {
       "n": "2352",
       "t": "Equal Row and Column Pairs",
       "zh": "",
       "slug": "equal-row-and-column-pairs",
       "d": "M",
       "st": "grad",
       "r": [
        false,
        false,
        true
       ],
       "ev": [
        {
         "date": "2026-11-12",
         "kind": "冷測",
         "level": "有小提示",
         "note": "陣列冷題清單第 3 題（沒寫過），新流程第一題。想法：列、行各轉字串當 key 進兩個 dict 計數——方向對；但合併說「取大的」被我打斷一次，用 2 列×3 行=6 的例子後自己講出相乘。bug：string.Join 沒分隔符，11,1 和 1,11 都變 \"111\"（LeetCode WA 給的），我只說「看 key 長怎樣」，自己改成逗號。fuzz 10 萬組（含 1/11/111 撞 key 情況）全過。"
        }
       ],
       "star": "",
       "hi": false,
       "base": ""
      }
     ]
    }
   ]
  }
 ],
 "sql": [
  {
   "n": "175",
   "t": "Combine Two Tables",
   "slug": "combine-two-tables",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "176",
   "t": "Second Highest Salary",
   "slug": "second-highest-salary",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "177",
   "t": "Nth Highest Salary",
   "slug": "nth-highest-salary",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "178",
   "t": "Rank Scores",
   "slug": "rank-scores",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "180",
   "t": "Consecutive Numbers",
   "slug": "consecutive-numbers",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "181",
   "t": "Employees Earning More Than Their Managers",
   "slug": "employees-earning-more-than-their-managers",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "182",
   "t": "Duplicate Emails",
   "slug": "duplicate-emails",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "183",
   "t": "Customers Who Never Order",
   "slug": "customers-who-never-order",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "184",
   "t": "Department Highest Salary",
   "slug": "department-highest-salary",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "185",
   "t": "Department Top Three Salaries",
   "slug": "department-top-three-salaries",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "196",
   "t": "Delete Duplicate Emails",
   "slug": "delete-duplicate-emails",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "197",
   "t": "Rising Temperature",
   "slug": "rising-temperature",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "595",
   "t": "Big Countries",
   "slug": "big-countries",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "596",
   "t": "Classes With at Least 5 Students",
   "slug": "classes-with-at-least-5-students",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "620",
   "t": "Not Boring Movies",
   "slug": "not-boring-movies",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "627",
   "t": "Swap Sex of Employees",
   "slug": "swap-sex-of-employees",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1179",
   "t": "Reformat Department Table",
   "slug": "reformat-department-table",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  }
 ],
 "other": [
  {
   "n": "2",
   "t": "Add Two Numbers",
   "slug": "add-two-numbers",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "7",
   "t": "Reverse Integer",
   "slug": "reverse-integer",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "9",
   "t": "Palindrome Number",
   "slug": "palindrome-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "16",
   "t": "3Sum Closest",
   "slug": "3sum-closest",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "64",
   "t": "Minimum Path Sum",
   "slug": "minimum-path-sum",
   "st": "y26",
   "r": [
    true,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "66",
   "t": "Plus One",
   "slug": "plus-one",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "67",
   "t": "Add Binary",
   "slug": "add-binary",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "81",
   "t": "Search in Rotated Sorted Array II",
   "slug": "search-in-rotated-sorted-array-ii",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "83",
   "t": "Remove Duplicates from Sorted List",
   "slug": "remove-duplicates-from-sorted-list",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "91",
   "t": "Decode Ways",
   "slug": "decode-ways",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "118",
   "t": "Pascal's Triangle",
   "slug": "pascals-triangle",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "120",
   "t": "Triangle",
   "slug": "triangle",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "136",
   "t": "Single Number",
   "slug": "single-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "141",
   "t": "Linked List Cycle",
   "slug": "linked-list-cycle",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "155",
   "t": "Min Stack",
   "slug": "min-stack",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "169",
   "t": "Majority Element",
   "slug": "majority-element",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "171",
   "t": "Excel Sheet Column Number",
   "slug": "excel-sheet-column-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "179",
   "t": "Largest Number",
   "slug": "largest-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "189",
   "t": "Rotate Array",
   "slug": "rotate-array",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "191",
   "t": "Number of 1 Bits",
   "slug": "number-of-1-bits",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "208",
   "t": "Implement Trie (Prefix Tree)",
   "slug": "implement-trie-prefix-tree",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "231",
   "t": "Power of Two",
   "slug": "power-of-two",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "234",
   "t": "Palindrome Linked List",
   "slug": "palindrome-linked-list",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "237",
   "t": "Delete Node in a Linked List",
   "slug": "delete-node-in-a-linked-list",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "263",
   "t": "Ugly Number",
   "slug": "ugly-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "268",
   "t": "Missing Number",
   "slug": "missing-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "290",
   "t": "Word Pattern",
   "slug": "word-pattern",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "303",
   "t": "Range Sum Query - Immutable",
   "slug": "range-sum-query-immutable",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "307",
   "t": "Range Sum Query - Mutable",
   "slug": "range-sum-query-mutable",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "328",
   "t": "Odd Even Linked List",
   "slug": "odd-even-linked-list",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "334",
   "t": "Increasing Triplet Subsequence",
   "slug": "increasing-triplet-subsequence",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "342",
   "t": "Power of Four",
   "slug": "power-of-four",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "367",
   "t": "Valid Perfect Square",
   "slug": "valid-perfect-square",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": []
  },
  {
   "n": "371",
   "t": "Sum of Two Integers",
   "slug": "sum-of-two-integers",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "378",
   "t": "Kth Smallest Element in a Sorted Matrix",
   "slug": "kth-smallest-element-in-a-sorted-matrix",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "402",
   "t": "Remove K Digits",
   "slug": "remove-k-digits",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "412",
   "t": "Fizz Buzz",
   "slug": "fizz-buzz",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "414",
   "t": "Third Maximum Number",
   "slug": "third-maximum-number",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "429",
   "t": "N-ary Tree Level Order Traversal",
   "slug": "n-ary-tree-level-order-traversal",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "445",
   "t": "Add Two Numbers II",
   "slug": "add-two-numbers-ii",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "476",
   "t": "Number Complement",
   "slug": "number-complement",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "485",
   "t": "Max Consecutive Ones",
   "slug": "max-consecutive-ones",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "523",
   "t": "Continuous Subarray Sum",
   "slug": "continuous-subarray-sum",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "525",
   "t": "Contiguous Array",
   "slug": "contiguous-array",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "539",
   "t": "Minimum Time Difference",
   "slug": "minimum-time-difference",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "557",
   "t": "Reverse Words in a String III",
   "slug": "reverse-words-in-a-string-iii",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "561",
   "t": "Array Partition",
   "slug": "array-partition",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "606",
   "t": "Construct String from Binary Tree",
   "slug": "construct-string-from-binary-tree",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "657",
   "t": "Robot Return to Origin",
   "slug": "robot-return-to-origin",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "703",
   "t": "Kth Largest Element in a Stream",
   "slug": "kth-largest-element-in-a-stream",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "709",
   "t": "To Lower Case",
   "slug": "to-lower-case",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "724",
   "t": "Find Pivot Index",
   "slug": "find-pivot-index",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "728",
   "t": "Self Dividing Numbers",
   "slug": "self-dividing-numbers",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "729",
   "t": "My Calendar I",
   "slug": "my-calendar-i",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "771",
   "t": "Jewels and Stones",
   "slug": "jewels-and-stones",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "791",
   "t": "Custom Sort String",
   "slug": "custom-sort-string",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "796",
   "t": "Rotate String",
   "slug": "rotate-string",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "804",
   "t": "Unique Morse Code Words",
   "slug": "unique-morse-code-words",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "814",
   "t": "Binary Tree Pruning",
   "slug": "binary-tree-pruning",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "821",
   "t": "Shortest Distance to a Character",
   "slug": "shortest-distance-to-a-character",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "832",
   "t": "Flipping an Image",
   "slug": "flipping-an-image",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "848",
   "t": "Shifting Letters",
   "slug": "shifting-letters",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "856",
   "t": "Score of Parentheses",
   "slug": "score-of-parentheses",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "867",
   "t": "Transpose Matrix",
   "slug": "transpose-matrix",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "884",
   "t": "Uncommon Words from Two Sentences",
   "slug": "uncommon-words-from-two-sentences",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "890",
   "t": "Find and Replace Pattern",
   "slug": "find-and-replace-pattern",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "905",
   "t": "Sort Array By Parity",
   "slug": "sort-array-by-parity",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "916",
   "t": "Word Subsets",
   "slug": "word-subsets",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "917",
   "t": "Reverse Only Letters",
   "slug": "reverse-only-letters",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "921",
   "t": "Minimum Add to Make Parentheses Valid",
   "slug": "minimum-add-to-make-parentheses-valid",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "922",
   "t": "Sort Array By Parity II",
   "slug": "sort-array-by-parity-ii",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "929",
   "t": "Unique Email Addresses",
   "slug": "unique-email-addresses",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "930",
   "t": "Binary Subarrays With Sum",
   "slug": "binary-subarrays-with-sum",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "931",
   "t": "Minimum Falling Path Sum",
   "slug": "minimum-falling-path-sum",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "938",
   "t": "Range Sum of BST",
   "slug": "range-sum-of-bst",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "942",
   "t": "DI String Match",
   "slug": "di-string-match",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "950",
   "t": "Reveal Cards In Increasing Order",
   "slug": "reveal-cards-in-increasing-order",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "961",
   "t": "N-Repeated Element in Size 2N Array",
   "slug": "n-repeated-element-in-size-2n-array",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "965",
   "t": "Univalued Binary Tree",
   "slug": "univalued-binary-tree",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "974",
   "t": "Subarray Sums Divisible by K",
   "slug": "subarray-sums-divisible-by-k",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "989",
   "t": "Add to Array-Form of Integer",
   "slug": "add-to-array-form-of-integer",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1008",
   "t": "Construct Binary Search Tree from Preorder Traversal",
   "slug": "construct-binary-search-tree-from-preorder-traversal",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1013",
   "t": "Partition Array Into Three Parts With Equal Sum",
   "slug": "partition-array-into-three-parts-with-equal-sum",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1038",
   "t": "Binary Search Tree to Greater Sum Tree",
   "slug": "binary-search-tree-to-greater-sum-tree",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1046",
   "t": "Last Stone Weight",
   "slug": "last-stone-weight",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "1071",
   "t": "Greatest Common Divisor of Strings",
   "slug": "greatest-common-divisor-of-strings",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1089",
   "t": "Duplicate Zeros",
   "slug": "duplicate-zeros",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1110",
   "t": "Delete Nodes And Return Forest",
   "slug": "delete-nodes-and-return-forest",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1122",
   "t": "Relative Sort Array",
   "slug": "relative-sort-array",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1160",
   "t": "Find Words That Can Be Formed by Characters",
   "slug": "find-words-that-can-be-formed-by-characters",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1161",
   "t": "Maximum Level Sum of a Binary Tree",
   "slug": "maximum-level-sum-of-a-binary-tree",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1189",
   "t": "Maximum Number of Balloons",
   "slug": "maximum-number-of-balloons",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1233",
   "t": "Remove Sub-Folders from the Filesystem",
   "slug": "remove-sub-folders-from-the-filesystem",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1267",
   "t": "Count Servers that Communicate",
   "slug": "count-servers-that-communicate",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1291",
   "t": "Sequential Digits",
   "slug": "sequential-digits",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1302",
   "t": "Deepest Leaves Sum",
   "slug": "deepest-leaves-sum",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1305",
   "t": "All Elements in Two Binary Search Trees",
   "slug": "all-elements-in-two-binary-search-trees",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1381",
   "t": "Design a Stack With Increment Operation",
   "slug": "design-a-stack-with-increment-operation",
   "st": "y19",
   "r": [
    true,
    false,
    false
   ],
   "ev": []
  },
  {
   "n": "1480",
   "t": "Running Sum of 1d Array",
   "slug": "running-sum-of-1d-array",
   "st": "y26",
   "r": [
    true,
    true,
    false
   ],
   "ev": []
  },
  {
   "n": "1524",
   "t": "Number of Sub-arrays With Odd Sum",
   "slug": "number-of-sub-arrays-with-odd-sum",
   "st": "y26",
   "r": [
    false,
    true,
    false
   ],
   "ev": []
  }
 ],
 "records": {
  "39": {
   "n": "39",
   "t": "Combination Sum",
   "zh": "组合总和",
   "slug": "combination-sum",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-07-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "一次過，比初版更乾淨。狀態還原：sum 傳值免撤、list 傳參考要 RemoveAt。"
    }
   ]
  },
  "40": {
   "n": "40",
   "t": "Combination Sum II",
   "zh": "组合总和II",
   "slug": "combination-sum-ii",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-07-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同層去重 i>idx && 相鄰相等就跳過。"
    }
   ]
  },
  "78": {
   "n": "78",
   "t": "Subsets",
   "zh": "子集",
   "slug": "subsets",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-07-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "進節點就收集，一次過。"
    }
   ]
  },
  "22": {
   "n": "22",
   "t": "Generate Parentheses",
   "zh": "",
   "slug": "generate-parentheses",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-07-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "剩餘 left/right 計數，兩個獨立 if 各自分岔。"
    }
   ]
  },
  "70": {
   "n": "70",
   "t": "Climbing Stairs",
   "zh": "爬楼梯完全背包版本",
   "slug": "climbing-stairs",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-08-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "白紙寫出滾動變數版，寫法跟舊版不同＝真的重推。"
    }
   ]
  },
  "746": {
   "n": "746",
   "t": "Min Cost Climbing Stairs",
   "zh": "使用最小花费爬楼梯",
   "slug": "min-cost-climbing-stairs",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-08-24",
     "kind": "閉卷",
     "level": "獨立",
     "note": "收尾 min(dp[n-1],dp[n-2]) 沒漏（上輪錯兩三次的點）。"
    }
   ]
  },
  "62": {
   "n": "62",
   "t": "Unique Paths",
   "zh": "不同路径",
   "slug": "unique-paths",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    false
   ],
   "ev": [
    {
     "date": "2026-08-24",
     "kind": "閉卷",
     "level": "獨立",
     "note": "定義與 base case 自己填對。"
    }
   ]
  },
  "102": {
   "n": "102",
   "t": "Binary Tree Level Order Traversal",
   "zh": "二叉树的层序遍历",
   "slug": "binary-tree-level-order-traversal",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-09-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "層序母模板。"
    },
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "二刷閉卷（上次 09-02）。queue＋先記 count 再跑 for 分層，空樹先回傳。20 萬組 fuzz（含 2000 節點）0 mismatch。"
    }
   ]
  },
  "200": {
   "n": "200",
   "t": "Number of Islands",
   "zh": "",
   "slug": "number-of-islands",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-09-03",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "兩個粗心 bug：迴圈條件誤用外層 i、邊界檢查用 j 存取用 y。AI 只指位置。"
    },
    {
     "date": "2026-10-11",
     "kind": "冷測",
     "level": "獨立",
     "note": "停 5 週後重寫，題意忘了、AI 只重述題目。BFS＋方向陣列，一次寫對、零 bug。"
    }
   ]
  },
  "150": {
   "n": "150",
   "t": "Evaluate Reverse Polish Notation",
   "zh": "逆波兰表达式求值",
   "slug": "evaluate-reverse-polish-notation",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-09-04",
     "kind": "閉卷",
     "level": "獨立",
     "note": "RPN 求值。"
    },
    {
     "date": "2026-11-15",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Stack 章題庫。Stack<string>，遇運算子 pop 兩個（先 pop 的是右運算元），一次過；20 萬組 fuzz 0 錯。"
    },
    {
     "date": "2026-11-16",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode Stack 測驗。沒有提示，HashSet 判斷運算子，Stack<string> 保存運算元；先 pop 的放右邊、後 pop 的放左邊，四則運算與往零截斷皆正確。20 萬組隨機合法 RPN 表達式對照生成時答案，0 mismatch。"
    }
   ]
  },
  "153": {
   "n": "153",
   "t": "Find Minimum in Rotated Sorted Array",
   "zh": "",
   "slug": "find-minimum-in-rotated-sorted-array",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-23",
     "kind": "練習",
     "level": "靠引導",
     "note": "NeetCode Binary Search 測驗，舊題重寫。起初想用左右端大小判斷方向，AI 用 [4,5,6,7,0,1,2] 引導改成只比較 mid 與 right，並直接說明 mid>right 時排除 mid 往右、否則 mid 仍可能是答案所以必須保留。第一版又多加 nums[left]>nums[mid] 的條件，且把右界寫成 mid-1；反例 [3,1,2] 會丟掉正是答案的 mid，AI 指出兩處後修正。編譯 0 warning、30 萬組隨機旋轉嚴格遞增陣列 fuzz 0 mismatch。卡點：移動邊界前沒有先判斷 mid 是否已確定不可能是答案；沒有證明就不能用 ±1 越過它。"
    },
    {
     "date": "2026-11-24",
     "kind": "閉卷",
     "level": "獨立",
     "note": "重寫時自行決定何時保留 mid。依程式邏輯檢查 5,050 組旋轉位置，全過；時間與空間複雜度答對。"
    },
    {
     "date": "2026-11-25",
     "kind": "練習",
     "level": "獨立",
     "note": "到期前主動重寫，本輪無解法提示。依程式邏輯檢查長度 1～100 的所有旋轉位置，5,050 組通過。11-27 照原排程閉卷驗證。"
    },
    {
     "date": "2026-11-30",
     "kind": "閉卷",
     "level": "靠引導",
     "note": "到期後閉卷重寫（距上次 5 天）。第一版拿 nums[l] 和 nums[m] 比，右界寫 mid-1，反例 [2,1]。第二版加了跟 nums[r] 比的兩個分支（是對的），但留著 nums[m]<nums[l] 時 l=m+1 的分支，反例 [3,1,2]。AI 直接說刪掉第一個分支；使用者表示看不懂 AI 的說明，最後自己寫成 nums[m]>nums[r] 時 l=m+1、否則 r=m。所有旋轉位置（長度 1～100）＋20 萬筆隨機測試 0 mismatch。複雜度沒講。卡點：開頭沿用 33 的 nums[l]<=nums[m]，兩題互相干擾。使用者這題做得很挫折。"
    },
    {
     "date": "2026-12-01",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天到期重寫，本輪未給解題提示。Neovim 的 C# 原檔編譯通過，101001 組旋轉陣列測試全過。"
    },
    {
     "date": "2026-12-04",
     "kind": "閉卷",
     "level": "獨立",
     "note": "到期重寫，距上次 3 天，本輪未給解題提示。C# 原檔通過 102,083 組測試，包含檔內舊反例、長度 1～64 的所有旋轉位置、10 萬組隨機對拍與最大長度測試。難題複習 2/3，下次 12-11。"
    },
    {
     "date": "2026-12-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "到期重寫，距上次 7 天，本輪未給解題提示。C# 原檔通過 102,083 組測試，含舊反例、長度 1～64 的全部旋轉位置、10 萬組隨機對拍及兩組長度 5,000 的測試。難題複習 3/3，畢業。"
    }
   ]
  },
  "49": {
   "n": "49",
   "t": "Group Anagrams",
   "zh": "",
   "slug": "group-anagrams",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-09-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "計數法建 key。"
    },
    {
     "date": "2026-11-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "沒先講想法直接寫，一次寫對（含空字串），fuzz 10 萬組全過。key＝26 格字母計數用 # 串起來（O(k) 建 key，比排序 O(k log k) 好）。複雜度答 O(n)/O(n) 不精確：應為 O(n·k) 時間、O(n·k) 空間，k＝最長字串長度。小地方：ContainsKey 後的 `?? new List` 多餘、可用 TryGetValue；回傳可直接 dict.Values。"
    },
    {
     "date": "2026-11-12",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode A&H 章節重測（距 11-11 一天）。一次 AC，fuzz 10 萬組全過。昨天提的小地方都改了：拿掉多餘的 ?? new List、直接回 dict.Values。"
    }
   ]
  },
  "198": {
   "n": "198",
   "t": "House Robber",
   "zh": "打家劫舍",
   "slug": "house-robber",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-24",
     "kind": "閉卷",
     "level": "獨立",
     "note": "停 13 天後 drill。"
    }
   ]
  },
  "236": {
   "n": "236",
   "t": "Lowest Common Ancestor of a Binary Tree",
   "zh": "二叉树的最近公共祖先",
   "slug": "lowest-common-ancestor-of-a-binary-tree",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-02",
     "kind": "練習",
     "level": "有小提示",
     "note": "忘了解法，寫之前 AI 講過 235/236 差別（後序、左右回報往上收）。bug：right 那行遞迴進 root.left（粗心型，跟 1026 Min/Max 同類）；[1,2,3] 這種小例子剛好對，AI 給反例 [1,null,2,null,3] p=2 q=3 才抓到。修正後 20 萬組 fuzz 0 mismatch。隔 ≥2 天要閉卷重寫。"
    },
    {
     "date": "2026-11-04",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "隔 2 天閉卷。① 用 left ?? right 只問到一邊（反例 [1,2,3,null,4] p=4 q=3 得 4），AI 畫圖手算。② 改成兩邊都問，但把結果寫回 root.left/root.right，會改壞輸入的樹（把 450/701 的「接回」用到查詢題上）；LeetCode 不抓，AI 實跑證明。③ 改區域變數後最後一行誤回 root.left ?? root.right。④ 最終版自己整理乾淨（去掉多餘的 p/q 配對判斷），20 萬組 fuzz 0 mismatch、樹不被改動。"
    }
   ]
  },
  "144": {
   "n": "144",
   "t": "Binary Tree Preorder Traversal",
   "zh": "",
   "slug": "binary-tree-preorder-traversal",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-26",
     "kind": "閉卷",
     "level": "獨立",
     "note": "遞迴＋迭代都寫。"
    }
   ]
  },
  "94": {
   "n": "94",
   "t": "Binary Tree Inorder Traversal",
   "zh": "",
   "slug": "binary-tree-inorder-traversal",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-26",
     "kind": "閉卷",
     "level": "獨立",
     "note": "遞迴過；迭代版沒寫出來。"
    }
   ]
  },
  "145": {
   "n": "145",
   "t": "Binary Tree Postorder Traversal",
   "zh": "",
   "slug": "binary-tree-postorder-traversal",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-26",
     "kind": "閉卷",
     "level": "獨立",
     "note": "遞迴過；迭代版先擱著。"
    }
   ]
  },
  "104": {
   "n": "104",
   "t": "Maximum Depth of Binary Tree",
   "zh": "二叉树的最大深度",
   "slug": "maximum-depth-of-binary-tree",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-10-26",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "有除錯討論。"
    },
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "基石題重寫（遞迴回傳值）。沒有提示，fuzz 30000 組全過。第二個 if 寫成 root == null && ...，永遠不成立的死碼（本意應是判斷葉子，但葉子不需要特判）。"
    },
    {
     "date": "2026-11-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "複習（距 11-07 三天）。一次寫對，標準寫法：null 回 0，回 1+max(左,右)。"
    }
   ]
  },
  "110": {
   "n": "110",
   "t": "Balanced Binary Tree",
   "zh": "平衡二叉树",
   "slug": "balanced-binary-tree",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-26",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "自底向上聚合，回傳 (高度, 是否平衡)。"
    },
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "沒有提示，一次寫對。回傳 (balanced, h) tuple，左右任一不平衡就提早回傳，O(n)。fuzz 40000 組全過（含 13053 棵平衡樹）。"
    }
   ]
  },
  "543": {
   "n": "543",
   "t": "Diameter of Binary Tree",
   "zh": "",
   "slug": "diameter-of-binary-tree",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-10-27",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "同招換題。卡在算邊還是算節點：左高＋右高＝經過該點的邊數。"
    },
    {
     "date": "2026-11-08",
     "kind": "閉卷",
     "level": "獨立",
     "note": "想法、複雜度 O(n)/O(h) 自己講對。AI 只提醒『左邊最長要怎麼拿、不能每個點重算高度』。用回傳 tuple (高度, 目前最大直徑) 一次後序算完，沒用全域變數；空節點高度 -1 讓邊數自然對上。20 萬組 fuzz（對照每點 BFS）0 mismatch，1 萬節點長鏈 OK。"
    }
   ]
  },
  "1026": {
   "n": "1026",
   "t": "Maximum Difference Between Node and Ancestor",
   "zh": "",
   "slug": "maximum-difference-between-node-and-ancestor",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-01",
     "kind": "冷測",
     "level": "有小提示",
     "note": "想法自己想出：後序回傳 (子樹 min, max, 子樹內答案)。max 那行誤寫 Math.Min（粗心型），空節點哨兵 int.MinValue 相減溢位。AI 給最小反例 [0,1]。子樹答案往上傳是自己補的。20 萬組 fuzz 0 mismatch。"
    }
   ]
  },
  "106": {
   "n": "106",
   "t": "Construct Binary Tree from Inorder and Postorder Traversal",
   "zh": "从中序与后序遍历序列构造二叉树",
   "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
   "d": "M",
   "st": "y26",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-01",
     "kind": "練習",
     "level": "靠引導",
     "note": "二刷閉卷，完全忘記。自己想到：根＝postorder 最後一個、四個 index 鎖範圍。卡在 postorder 怎麼切（要用左子樹的『個數』切，不是拿 inorder 的位置、也不是去 postorder 找值）。AI 多次解釋仍轉不過來，主動跳過。隔 ≥2 天先寫切片版。"
    }
   ]
  },
  "98": {
   "n": "98",
   "t": "Validate Binary Search Tree",
   "zh": "验证二叉搜索树",
   "slug": "validate-binary-search-tree",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-01",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "一開始把 98 和 110 搞混。AI 給反例 5→10→7→12 後，自己想到從上往下帶 (下限, 上限)。兩個坑都靠 fuzz 反例抓到：① 相等要算不合法（[0,null,1,1]）② 用 int.MinValue/MaxValue 當「沒有邊界」會撞到真的極值（[0,-2147483648]），AI 列三種解法、建議改 long。30 萬組 fuzz 0 mismatch。下次 BST 題先問：相等怎麼辦、極值怎麼辦。"
    },
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔 6 天再寫。自己講出從上往下帶 (min,max)、O(n)/O(h)。說不記得 11-01 的坑，但兩個都自己避掉：嚴格不等（相等不合法）、用 long 邊界。30 萬組 fuzz（含 int 極值、相等值）0 mismatch，1 萬節點長鏈 OK。自評「比想像中簡單」。"
    }
   ]
  },
  "226": {
   "n": "226",
   "t": "Invert Binary Tree",
   "zh": "翻转二叉树",
   "slug": "invert-binary-tree",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "二刷閉卷，沒有 AI 介入。後序：先遞迴左右，再交換。20 萬組 fuzz＋5000 節點鏈 0 mismatch。"
    }
   ]
  },
  "235": {
   "n": "235",
   "t": "Lowest Common Ancestor of a Binary Search Tree",
   "zh": "二叉搜索树的最近公共祖先",
   "slug": "lowest-common-ancestor-of-a-binary-search-tree",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-02",
     "kind": "練習",
     "level": "有小提示",
     "note": "寫之前 AI 講過 235/236 差別、p q 無大小關係要寫對稱判斷。遞迴版，邏輯對；兩個打字錯（少 ||、roo.val）編譯不過，改了幾輪才存檔對。最後一行 left ?? right 是走不到的死碼（BST 值唯一，所有情況前面都處理了）。20 萬組 fuzz（含鏈狀）0 mismatch。下次閉卷寫 while 版 O(1) 空間。"
    },
    {
     "date": "2026-11-02",
     "kind": "練習",
     "level": "有小提示",
     "note": "接著寫迭代版：先 queue 版、再 while 單變數版。兩版都犯同一個錯：分岔時回傳 root 而不是 current（反例 [5,3,6,2,4,null,null,1] p=1 q=4 得 5）。AI 指出後修正，20 萬組 fuzz 0 mismatch。遞迴版也精簡成三種情況。 最終提交版：拿掉 current 直接移動 root，O(h)/O(1)。LeetCode Runtime 101～124 ms 起伏是雜訊（演算法本身 <0.001 ms），不用追。"
    },
    {
     "date": "2026-11-04",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔 2 天閉卷，AI 沒介入。寫遞迴三情況版（不是原定的 while 版）。第一行 root==p||root==q 多餘（else 已涵蓋）但無害。20 萬組 fuzz（含鏈狀）0 mismatch。 接著閉卷寫 while 版：漏了 else，迴圈內 return 每圈都執行（LeetCode 範例 p=3 q=5 得 2）。AI 畫圖手算後自己補 else，20 萬組 fuzz 0 mismatch。"
    },
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔 3 天閉卷，自己覺得忘了，但寫出最精簡的三情況遞迴版（都大往右、都小往左、否則就是 root），11-04 那行多餘的 root==p||root==q 也沒了。20 萬組 fuzz（含鏈狀、大數值）0 mismatch。"
    }
   ]
  },
  "209": {
   "n": "209",
   "t": "Minimum Size Subarray Sum",
   "zh": "长度最小的子数组",
   "slug": "minimum-size-subarray-sum",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-02",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "副線二刷。想法和複雜度一開始就對（可變窗口，右擴左縮）。卡在邊界，改了 4 版：① while 條件在 right 到底時就停、沒機會檢查最後的 sum ② res 初始值用 nums.Length 當「沒找到」，答案剛好等於 n 時誤判 ③ 修迴圈時曾寫出無窮迴圈（right < n-1）、陣列越界（right 先加再讀）。AI 只給最小反例 [1] t=1／t=2 和方向提示，修法自己想出。累到想放棄但寫完。30 萬組 fuzz＋10^5 大陣列 0 mismatch。 同晚重寫成標準版（for 擴張＋內層 while 收縮，長度用 i-left+1），一次過 fuzz。"
    },
    {
     "date": "2026-12-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "閉卷重寫。釐清題意為總和至少達到 target，之後自行完成。左指標從 -1 開始，先遞增再計長度並扣掉該元素。兩組原檔註記的測資及 10 萬組隨機測試皆與暴力解一致。"
    }
   ]
  },
  "450": {
   "n": "450",
   "t": "Delete Node in a BST",
   "zh": "删除二叉搜索树中的节点",
   "slug": "delete-node-in-a-bst",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-03",
     "kind": "練習",
     "level": "靠引導",
     "note": "一刷看答案，這次等於第一次自己寫。自己做到：照 BST 大小往一邊找、沒右子樹回傳左、遞迴回傳值接回父節點、FindMin 最後改成回傳 (min, 刪掉最小後的子樹根) 而且寫對。卡住：① 以為 FindMin 回傳的是最小節點的父節點 ② 中途從 A（左子樹接到右子樹最小節點）換成 B（後繼值替代）③ 沒用 found.node 接回 root.right，反例 [1,null,2] key=1 得 [2,null,2]。AI 講了 A 的兩步、畫圖解釋為什麼要接回 root.right。挫折到想放棄，但最後自己補上 root.right = found.node 寫完。26 萬組 fuzz（0～12 節點、含刪不存在的 key）0 mismatch。11-05 後閉卷重寫，先畫圖再寫。"
    },
    {
     "date": "2026-11-05",
     "kind": "練習",
     "level": "靠引導",
     "note": "閉卷重寫第三次，未完成。方向反、右子樹 null 的情況已自己修好；卡在換值後要對右子樹遞迴 DeleteNode 刪掉最小值，試了 root.right=node 和 root.right=node.right 都錯。最後口頭給答案。11-06 再閉卷重寫。"
    },
    {
     "date": "2026-11-06",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "第四次重寫，完成。昨晚卡的「換值後對右子樹遞迴 DeleteNode 並接回」這次自己寫出來。手滑兩處：往左右走沒接回傳值、FindMin 遞迴傳 root 沒往左；指出後改好，fuzz 全過。"
    }
   ]
  },
  "101": {
   "n": "101",
   "t": "Symmetric Tree",
   "zh": "对称二叉树",
   "slug": "symmetric-tree",
   "d": "E",
   "st": "y26",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-03",
     "kind": "練習",
     "level": "有小提示",
     "note": "二刷。先問了很多題意（鏡像 vs 兩邊一樣、不規則形狀、只有 root）。AI 用圖走過一次「比較一對節點、外側對外側、內側對內側」後自己寫出，一次對。root==null 回 false（題目 n≥1 走不到，但空樹語意上應為 true）。30 萬組 fuzz（約一半對稱、含近似對稱）0 mismatch。"
    }
   ]
  },
  "701": {
   "n": "701",
   "t": "Insert into a Binary Search Tree",
   "zh": "二叉搜索树中的插入操作",
   "slug": "insert-into-a-binary-search-tree",
   "d": "M",
   "st": "y26",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-03",
     "kind": "練習",
     "level": "有小提示",
     "note": "二刷。一開始想「找第一個比 val 大的節點插左邊」，AI 給反例（插 0，4 的左邊已有 2）。自己修成 BST 搜尋往下走；AI 補了「走到空的位置就是插入點」並提到可用 450 的回傳子樹根。寫出遞迴版，一次對，用的正是 450 剛學的「回傳子樹根、接回父節點」。30 萬組 fuzz（含空樹、鏈狀）0 mismatch。"
    }
   ]
  },
  "438": {
   "n": "438",
   "t": "Find All Anagrams in a String",
   "zh": "",
   "slug": "find-all-anagrams-in-a-string",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-04",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "副線二刷（一刷 06-17 Python）。想法自己講：雙指針＋計數＋一個變數記剩幾個。AI 只問了「怎麼判斷是重新排列、進出怎麼更新」，並提醒只看存不存在不夠（重複字母）、建議 int[26]。寫出的是可變視窗版：字母超量或視窗滿就縮左邊，len==0 且該字母計數為 0 即命中——不是固定視窗標準版但正確。一次過 30 萬組 fuzz＋3 萬字大字串。沒講複雜度就寫了。97 魔術數字可改 'a'。"
    },
    {
     "date": "2026-12-05",
     "kind": "閉卷",
     "level": "獨立",
     "note": "自己提出記錄 p 的字母數量、出現負數就縮窗，以 26 格陣列實作。C# 原檔與逐窗排序的暴力解對拍 10 萬組全過。"
    }
   ]
  },
  "617": {
   "n": "617",
   "t": "Merge Two Binary Trees",
   "zh": "合并二叉树",
   "slug": "merge-two-binary-trees",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-05",
     "kind": "閉卷",
     "level": "獨立",
     "note": "一次寫對，fuzz 20000 組全過。改 root1 原地合併，遞迴回傳子樹根再接回（改結構模式）。"
    }
   ]
  },
  "669": {
   "n": "669",
   "t": "Trim a Binary Search Tree",
   "zh": "修剪二叉搜索树",
   "slug": "trim-a-binary-search-tree",
   "d": "M",
   "st": "y26",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-06",
     "kind": "練習",
     "level": "有小提示",
     "note": "沒寫過的同機制題（關 2）。自己想到「小於 low 左邊整串刪」，一開始以為要像 450 找右樹最小補上；提示「讓它消失、回傳修剪後的右子樹」後一次寫對，fuzz 30000 組全過。理解：每次剪等於 450 只有一個孩子的情況。"
    }
   ]
  },
  "108": {
   "n": "108",
   "t": "Convert Sorted Array to Binary Search Tree",
   "zh": "将有序数组转换为二叉搜索树",
   "slug": "convert-sorted-array-to-binary-search-tree",
   "d": "E",
   "st": "y26",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-06",
     "kind": "練習",
     "level": "靠引導",
     "note": "想法自己講對（取中間當根、左右遞迴）。第一版把 root 從外面傳進去補、mid 括號錯、左右範圍含 mid；我用文字講了「給範圍、函數內 new、左右接上、回傳」的結構後重寫。再卡在停止條件 start>=end（end 含在內，[0] 回 null）的差一錯誤，提示後改好，fuzz 20000 組全過。start==end 那行多餘但不影響。"
    }
   ]
  },
  "404": {
   "n": "404",
   "t": "Sum of Left Leaves",
   "zh": "左叶子之和",
   "slug": "sum-of-left-leaves",
   "d": "E",
   "st": "y26",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-06",
     "kind": "練習",
     "level": "有小提示",
     "note": "自己選對判斷位置（站在父節點看左孩子是否葉子）。第一版回傳 root.val 且提早 return 沒走右子樹；逐步走例子說明後改成「左葉值＋右子樹遞迴」，fuzz 30000 組全過。"
    }
   ]
  },
  "112": {
   "n": "112",
   "t": "Path Sum",
   "zh": "路径总和",
   "slug": "path-sum",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "沒有提示，自己寫完（葉子判斷 root.val == targetSum，往下傳 targetSum - root.val），fuzz 30000 組全過。第二個 if 的 root != null 多餘。"
    }
   ]
  },
  "111": {
   "n": "111",
   "t": "Minimum Depth of Binary Tree",
   "zh": "二叉树的最小深度",
   "slug": "minimum-depth-of-binary-tree",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "只看了題目兩個例子的圖，沒有解法提示。自己處理「單邊為空不算葉子」的陷阱（空的一邊當 int.MaxValue），一次寫對，fuzz 30000 組全過。"
    }
   ]
  },
  "100": {
   "n": "100",
   "t": "Same Tree",
   "zh": "",
   "slug": "same-tree",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "結構一開始就對（兩邊都 null 回 true、左右遞迴 &&）。卡在用 p == q 比較（C# 比的是參考不是值），指出後改成兩邊非 null 且 val 相等，fuzz 30000 組全過。"
    }
   ]
  },
  "700": {
   "n": "700",
   "t": "Search in a Binary Search Tree",
   "zh": "二叉搜索树中的搜索",
   "slug": "search-in-a-binary-search-tree",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "沒有提示，一次寫對（方向正確、找到回傳節點、null 回傳 null），fuzz 30000 組全過，比對回傳的是同一個節點。"
    }
   ]
  },
  "257": {
   "n": "257",
   "t": "Binary Tree Paths",
   "zh": "二叉树的所有路径",
   "slug": "binary-tree-paths",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "用後序回傳子樹路徑清單、再在前面加 root.val 的寫法（不是回溯）。一度 WA（[1,2,3,null,null,4] 輸出 1->3->2），只畫了圖沒解釋，自己改好，fuzz 30000 組全過。主函數 res 沒用到。基石要的「由上往下帶路徑＋回溯」版本還沒寫。"
    },
    {
     "date": "2026-11-07",
     "kind": "練習",
     "level": "靠引導",
     "note": "回溯版（共用路徑、加入→遞迴→撤銷）。錯誤：AddRange vs Add、Remove(值) vs RemoveAt(位置)、在葉子沒收集、只加葉子、父節點在左右之間幫孩子刪。我用文字列出一次呼叫的 5 步順序後改好，fuzz 30000 組全過。重點：誰加的誰刪，刪在左右都走完之後。"
    },
    {
     "date": "2026-11-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "回溯版複習（11-07 靠引導寫出）。約 20 分鐘內、沒提示，fuzz 5 萬筆全過。共用 path、葉子收集時複製、自己 Add 自己 RemoveAt 都對。小地方：葉子分支 RemoveAt+return 可省成統一走到底再 RemoveAt；先收 int list 再轉字串多一輪。"
    }
   ]
  },
  "199": {
   "n": "199",
   "t": "Binary Tree Right Side View",
   "zh": "",
   "slug": "binary-tree-right-side-view",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode 樹章。2019 寫過、2026 第一次。102 層序骨架，每層開始前用 queue.Last() 取這層最右邊。Last() 是 LINQ、會掃整個 queue，但 queue 當下剛好是一層，總共仍 O(n)。20 萬組 fuzz 0 mismatch。"
    }
   ]
  },
  "1448": {
   "n": "1448",
   "t": "Count Good Nodes in Binary Tree",
   "zh": "",
   "slug": "count-good-nodes-in-binary-tree",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode 樹章，從沒寫過（關 2：同 1026 的「往下帶路徑最大值」）。只問了題意，想法、>= 條件、O(n)/O(h) 都自己講對，一次寫對。用 int.MinValue 當初始最大值（只拿來比較、不相減，所以沒有 1026/98 的溢位坑）。20 萬組 fuzz＋10 萬節點長鏈 0 mismatch。"
    }
   ]
  },
  "230": {
   "n": "230",
   "t": "Kth Smallest Element in a BST",
   "zh": "",
   "slug": "kth-smallest-element-in-a-bst",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-08",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode 樹章收尾。2019 寫過、2026 第一次。中序遍歷＋List 收前 k 個、滿了就不往右走（提早停）。自己覺得解法奇怪，其實就是中序＋提早結束，List 只當計數器用。沒先講想法/複雜度就直接寫。20 萬組 fuzz 0 mismatch，1 萬節點長鏈 OK。時間 O(h+k)、空間 O(h+k)。"
    }
   ]
  },
  "572": {
   "n": "572",
   "t": "Subtree of Another Tree",
   "zh": "",
   "slug": "subtree-of-another-tree",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-08",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "NeetCode 樹章收尾。想法自己講對（走訪每個節點當起點＋same tree 比較）；複雜度先講 O(n)，AI 給『全是 1、只有最底形狀不同』的例子後改成 O(m×n)。主函式用迭代前序（stack）、IsSame 遞迴。30 萬組 fuzz 0 mismatch。小瑕疵：一開始先 Push(root) 又拿 current=root，root 會在最後被 pop 再走一次，整棵樹大約掃兩遍——結果對但多做一倍。nvim 中途被關，靠 swap 救回。"
    }
   ]
  },
  "242": {
   "n": "242",
   "t": "Valid Anagram",
   "zh": "有效的字母异位词",
   "slug": "valid-anagram",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-08",
     "kind": "閉卷",
     "level": "獨立",
     "note": "新策略（NeetCode 主題順序、先題庫再 NeetCode 測）A&H 章第一題。計數陣列 int[26]，s 加、t 減，減到 <0 提早回 false，最後掃一次 >0。沒先講想法/複雜度就直接寫。30 萬組 fuzz 0 mismatch。O(n)、O(1)。小瑕疵：用 97 魔術數字（寫 'a' 較清楚）；可先比長度就省掉最後那圈。"
    }
   ]
  },
  "349": {
   "n": "349",
   "t": "Intersection of Two Arrays",
   "zh": "两个数组的交集",
   "slug": "intersection-of-two-arrays",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-08",
     "kind": "閉卷",
     "level": "獨立",
     "note": "A&H 章第二題。這次有先講想法和複雜度 O(m+n)/O(n)。口頭想法是『第二個陣列 Add 進同一個 set，加不進去的就是答案』——這樣 nums2 自己重複（nums1=[1], nums2=[2,2]）會誤判；但寫的時候自己改成 Contains 查＋結果用另一個 HashSet 去重，所以 code 是對的。30 萬組 fuzz 0 mismatch。開頭判空那行多餘但無害。"
    }
   ]
  },
  "105": {
   "n": "105",
   "t": "Construct Binary Tree from Preorder and Inorder Traversal",
   "zh": "",
   "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
   "d": "M",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "練習",
     "level": "有小提示",
     "note": "未完成，先欠著（晚上補）。一開始以為中序倒數第二個是右樹根；提示後知道前序第一個是根。寫出來只有頂層用前序找根，子樹改成取中序 mid（套 108），[1,2,3]/[3,2,1] WA。卡在：每個子樹的根要從『該子樹那段前序』拿，左子樹節點數由中序切點算出。"
    },
    {
     "date": "2026-11-09",
     "kind": "練習",
     "level": "靠引導",
     "note": "晚上補寫仍未完成，明天再寫。停止條件改了三版（start<end → 加 start==end → start>end）才對，fuzz 反例依序 [1]（stack overflow）、[1]（回 null）、[2,1]/[1,2]（回 null）。結構問題：只用一組 start/end 同時當 preorder 和 inorder 的範圍。口頭演算法自己講對（preorder 頭＝根 → inorder 算左邊幾個 k → 回 preorder 切），但不懂『同一子樹在兩陣列長度一樣、起點不一樣』。AI 用表格逐層列 pre/in 位置後理解。建議明天先寫切片版（傳小陣列，不用 index）。"
    }
   ]
  },
  "1": {
   "n": "1",
   "t": "Two Sum",
   "zh": "两数之和",
   "slug": "two-sum",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "A&H 章基石（HashMap 補數查表）。存『補數→索引』、看到 nums[i] 在表裡就配對，想法對。第一版用 dict.Add，重複補數會丟例外（[1,1,2,3] t=5），指出後改成索引子設值並加 break。這次沒跑 fuzz（使用者擋掉執行），靠讀程式碼確認。"
    }
   ]
  },
  "454": {
   "n": "454",
   "t": "4Sum II",
   "zh": "四数相加II",
   "slug": "4sum-ii",
   "d": "M",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "練習",
     "level": "靠引導",
     "note": "第一次寫（meet in the middle）。自己想到用 dictionary、前兩個陣列相加，也自己提出兩個 dictionary 次數相乘的版本（正確）；value 存次數、後半查 -(c+d) 是引導出來的。寫完 fuzz 5000 組＋極值（2^28 不溢位、答案 16 億）全過。11-12 閉卷重寫驗收。"
    }
   ]
  },
  "202": {
   "n": "202",
   "t": "Happy Number",
   "zh": "快乐数",
   "slug": "happy-number",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "閉卷",
     "level": "獨立",
     "note": "想法自己講對（HashSet 記出現過的和，重複＝有環，到 1＝happy）。一次寫對，fuzz 4 萬組（1～20000 全測＋隨機到 int.MaxValue）全過。小地方：最後 return false 執行不到、list 多餘、Math.Pow 走 double 可改 d*d。複雜度事後補講 O(log n)/O(log n)，正確。"
    }
   ]
  },
  "383": {
   "n": "383",
   "t": "Ransom Note",
   "zh": "赎金信",
   "slug": "ransom-note",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "閉卷",
     "level": "獨立",
     "note": "想法、複雜度 O(n)/O(1) 先講再寫（時間嚴格是 O(m+n)）。int[26] 計 magazine、ransomNote 扣到負就 false，用 'a' 不用魔術數字（242 的建議有吸收）。一次過，30 萬組 fuzz 0 mismatch。 LeetCode 21:51 一次 AC。2019 第一刷 5 次 WA 才過。"
    }
   ]
  },
  "238": {
   "n": "238",
   "t": "Product of Array Except Self",
   "zh": "",
   "slug": "product-of-array-except-self",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-09",
     "kind": "閉卷",
     "level": "獨立",
     "note": "A&H 章前綴和第一題。想法自己講對（左累乘、右累乘兩陣列，idx 取 a[idx-1]×b[idx+1]、越界當 1），複雜度 O(n)/O(n) 對。一次過，30 萬組 fuzz（含 0、負數）0 mismatch。left/right 存的是『含自己』的累乘，所以合併時要錯一格、首尾特判。自己主動提出『感覺可以 O(1)』，追問待做。 LeetCode 22:20 一次 AC。"
    },
    {
     "date": "2026-11-12",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "O(1) 額外空間 follow-up（前綴積原本延後，使用者自己主動寫）。res 先存左積、right 用單一變數從右掃乘上去，一次寫對，30 萬組 fuzz（含 0、負數）0 mismatch。等級記有小提示：兩個方向（左積存進 res、右邊只需一個變數）是 AI 11-09 給的，這次隔 3 天自己寫出來。小地方：res[i]=1 再 *=left 可直接寫成 =left。"
    }
   ]
  },
  "15": {
   "n": "15",
   "t": "3Sum",
   "zh": "三数之和",
   "slug": "3sum",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-10",
     "kind": "練習",
     "level": "靠引導",
     "note": "骨架自己講出來（固定 i、j/k 對撞、i 跟前一個比去重），但漏講排序、空間誤答 O(n)。寫了四版：①沒排序、收索引、j 多一層 for ②去重放在每輪且跟後一個比、if 只跳一次、k 沒去重 → 漏 [-4,-2,2,2]、重複 [-2,0,0,2,2] ③去重移進命中分支但條件沒守 j<k → [0,0,0] 越界 ④ fuzz 20 萬筆全過。去重位置與條件是我指出的。11-13 閉卷重寫。"
    },
    {
     "date": "2026-11-10",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "同一天晚上重寫（早上另一台靠引導寫出），所以只算短期記憶、不算隔天驗收，11-12 照排。骨架、三處去重（i 跟前一個比、命中後 j/k 各自跳過相同且守 k>j）都自己寫對；又漏了排序（早上也漏講），fuzz 反例 [3,0,-2,-1] 回空，加 Array.Sort 後 30 萬組 0 mismatch。 事後講複雜度 O(n²)/O(log n)（排序的遞迴堆疊，不算輸出）正確——早上誤答 O(n)，這次對了。也自己確認 j 去重為何不會漏（先 j++ 再跟 j-1 比＝剛用掉的值）。"
    },
    {
     "date": "2026-11-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天驗收（距 11-10 早上第一次一天）。自己寫、沒在 session 講想法；本機檔 08:46 重開、LeetCode 08:53 一次 AC，約 7 分鐘。這次記得排序；i 跟前一個比、命中後 j/k 先各移一格再 while 跳過相同並守 k>j，全對。fuzz 20 萬組全過。下一關：11-14 左右再閉卷一次＋40 Combination Sum II（同一條去重規則的變形）。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題清單複習（第 2 次）。一次寫對：有排序、i 跟前一格比去重、找到後 j++ k-- 再各自跳過重複。fuzz 0 mismatch。之前卡的『漏排序』『去重跟哪格比』都沒再犯。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同日第二次（傍晚，當 NeetCode TP 章測驗）。一次寫對，fuzz 0 mismatch。同一天，不算難題清單另一次（仍 2/3，下次 11-21）。"
    },
    {
     "date": "2026-11-23",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題清單 3/3，畢業。距上次 11-14 隔 9 天。排序、i 跟 i-1 去重、找到解後兩邊都移再 while 跳重複，一次提交 AC，fuzz 20 萬筆全過。"
    }
   ]
  },
  "18": {
   "n": "18",
   "t": "4Sum",
   "zh": "四数之和",
   "slug": "4sum",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-10",
     "kind": "練習",
     "level": "有小提示",
     "note": "緊接 15 寫，模板自己套過來（排序、兩層固定、內層對撞、命中後去重）。我指出的錯：少內層 while、移動方向反、j 去重條件（先寫 j>0、再寫 j>i，最後才 j>i+1）、四數和 int 溢位。第三版 fuzz 20 萬筆（含 ±1e9）全過。反覆錯在「指針第一個位置是哪一格」的邊界條件。"
    },
    {
     "date": "2026-11-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同一天晚上重寫（早上另一台有小提示），只算短期記憶，11-12 照排。這次自己記得排序、j 去重 j>i+1、long 防溢位；中途自己用 LeetCode 範例跑出錯（只回 [[-2,0,0,2]]），自己除錯修好，AI 沒給提示。改用 tmp=target-(i+j) 再比 k+l，方向 val>0→k++ 正確。20 萬組 fuzz（含 ±1e9 溢位）0 mismatch。"
    },
    {
     "date": "2026-11-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天驗收。LeetCode 09:06 一次 AC（15 是 08:53 交，中間約 13 分鐘）。排序、i/j 去重（j>i+1）、命中後 k/l 先移再 while 跳過並守 l>k、long 防溢位全部自己寫對。target−兩數和的寫法讓方向變成 val>0→k++，也對。fuzz 20 萬組（含 ±1e9）全過。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "跟 15 一起複習。i/j 去重（含 j > i+1）、long 防溢位都對；但 k/l 那段漏了 while(k<l) 外圈，只比一次（[-1,-1] target=3 越界）。使用者問哪裡錯，AI 指出『少了 while(k<l)』後一次改對，fuzz 0 mismatch。"
    }
   ]
  },
  "128": {
   "n": "128",
   "t": "Longest Consecutive Sequence",
   "zh": "",
   "slug": "longest-consecutive-sequence",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-11",
     "kind": "練習",
     "level": "靠引導",
     "note": "07-30 寫過（TLE 一次後 AC）。這次 HashSet 自己想到，但兩版都是每個數往後數 O(n²)（第二版只改上限、沒改起點）。關鍵「x-1 在 set 裡就跳過、只從串頭數」是我直接講的。第三版 fuzz 10 萬組全過、10 萬連續數 4ms。使用者自評：忘記可以往前看、想複雜了。小地方：hashset.ToArray 多餘，可直接 foreach set。進難題清單。"
    },
    {
     "date": "2026-11-12",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題清單隔天重寫（1/3）。一次寫對：外層直接跑 set、x-1 在 set 就跳過、只從串頭往後數。昨天的小地方（ToArray 多餘）也改掉了。fuzz 10 萬組全過、10 萬連續數 3ms。"
    },
    {
     "date": "2026-11-12",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同日晚上再寫一次（早上 10:33 已閉卷獨立），只算短期記憶，難題進度仍是 1/3，下次照排 11-15。一次寫對：外層跑 set、x-1 在 set 就跳過、從串頭往後數。30 萬組 fuzz 0 mismatch、20 萬數 1ms。值域 ±1e9 所以 i++ 溢位不會發生。"
    },
    {
     "date": "2026-11-15",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題複習。外層跑 set、x-1 在 set 就跳過，只從串頭往後數；20 萬組 fuzz 0 錯，10 萬長連續串 2ms。"
    }
   ]
  },
  "560": {
   "n": "560",
   "t": "Subarray Sum Equals K",
   "zh": "",
   "slug": "subarray-sum-equals-k",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-11",
     "kind": "練習",
     "level": "靠引導",
     "note": "07-20、07-23 AC 過。這次骨架（累加 sum、dict 先放 (0,1)、查 sum-k）自己寫出，但「查」和「存」混在一起，改四版：①存 sum-k 且先加再算 ②查到只 count++、存 sum 放 else ③拆成兩個迴圈先存完再查 ④一個迴圈先查再存，fuzz 20 萬組全過。我第三輪的解釋太長、使用者看不懂，改用白話（先問前面有幾個 sum-k、再把自己記下來）才通。進難題清單。"
    },
    {
     "date": "2026-11-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同日晚間主動再寫一遍，AI 沒給提示。這次一次寫出標準 O(n)/O(n)：dict 先放 (0,1)，每格累加 sum，先把 dict[sum-k] 的次數加進答案，再累計 dict[sum]；查和存已正確拆開且順序正確。隨機陣列（含負數、0）對照 O(n²) 暴力 fuzz 20 萬組，0 mismatch。難題短期驗收 1/3；後續複習仍照使用者決定延後。"
    },
    {
     "date": "2026-11-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題隔 2 天重寫（2/3，原排 11-14，提早一天）。一次寫對：dict 先放 (0,1)、累加 sum、先查 sum-k 加進答案、再記 sum。20 萬組 fuzz（含負數、0）0 mismatch，2 萬個 0 跑 6ms。中途 nvim 跳 11-11 的舊暫存檔，確認無未存內容後刪掉。 寫完講複雜度 O(n)/O(n) 正確。"
    }
   ]
  },
  "217": {
   "n": "217",
   "t": "Contains Duplicate",
   "zh": "",
   "slug": "contains-duplicate",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode A&H 測驗暖身（2019-08 寫過）。HashSet.Add 回 false 就 true，一次寫對，標準解。O(n)/O(n)，沒先講。"
    }
   ]
  },
  "451": {
   "n": "451",
   "t": "Sort Characters By Frequency",
   "zh": "",
   "slug": "sort-characters-by-frequency",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-12",
     "kind": "冷測",
     "level": "有小提示",
     "note": "陣列冷題清單第 2 題（沒寫過）。想法自己講對：計數＋bucket sort（次數當索引）再組字串。過程：①最後迴圈 i++ 寫成往上 → 任何輸入越界（給反例 \"a\"）②修好後正確但 map 存整串 string 用 += → 50 萬同字母 20 秒，O(n²)（我提示 += 每次複製、問「需要存整串嗎」）③改存次數＋StringBuilder，編譯錯 4 個（?? 用在 int、殘留變數 m、沒 ToString）④bucket 索引寫成 map.Length → 越界 ⑤bucket[map[i]] 過：10 萬組正確、50 萬字元 6ms。複雜度 O(n)/O(n) 沒講。跨 11-11 晚～11-12 早。"
    }
   ]
  },
  "1347": {
   "n": "1347",
   "t": "Minimum Number of Steps to Make Two Strings Anagram",
   "zh": "",
   "slug": "minimum-number-of-steps-to-make-two-strings-anagram",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-12",
     "kind": "冷測",
     "level": "有小提示",
     "note": "陣列冷題清單第 1 題（沒寫過）。一開始不確定「最少」在哪、只想看 t 有 s 沒有的字元；我用範例 1 指出要比次數不是比有沒有，之後自己講出「每個字母多出來的加總」。一次寫對：int[26] s 加 t 減、加總正數，fuzz 20 萬組全過。加的是正數（s 比 t 多）而我講的是 t 多出來的，兩者相等因為等長——沒說明。複雜度 O(n)/O(1) 沒講。"
    }
   ]
  },
  "2352": {
   "n": "2352",
   "t": "Equal Row and Column Pairs",
   "zh": "",
   "slug": "equal-row-and-column-pairs",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-12",
     "kind": "冷測",
     "level": "有小提示",
     "note": "陣列冷題清單第 3 題（沒寫過），新流程第一題。想法：列、行各轉字串當 key 進兩個 dict 計數——方向對；但合併說「取大的」被我打斷一次，用 2 列×3 行=6 的例子後自己講出相乘。bug：string.Join 沒分隔符，11,1 和 1,11 都變 \"111\"（LeetCode WA 給的），我只說「看 key 長怎樣」，自己改成逗號。fuzz 10 萬組（含 1/11/111 撞 key 情況）全過。"
    }
   ]
  },
  "1338": {
   "n": "1338",
   "t": "Reduce Array Size to The Half",
   "zh": "",
   "slug": "reduce-array-size-to-the-half",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-12",
     "kind": "冷測",
     "level": "獨立",
     "note": "陣列冷題清單第 4 題（沒寫過）。沒講想法直接寫，零提示、一次寫對：dict 計次數 → 次數當索引做 bucket（沿用 451 的招）→ 從最大次數往下貪心扣，扣到 ≤ 一半就回傳。fuzz 20 萬組全過、10 萬全不同 3ms。"
    }
   ]
  },
  "347": {
   "n": "347",
   "t": "Top K Frequent Elements",
   "zh": "前K个高频元素",
   "slug": "top-k-frequent-elements",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-12",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode A&H 測驗（07 月寫過，隔 4 個月）。零提示一次寫對：dict 計次數 → 大小 k 的 min-heap（PriorityQueue 以次數為 priority，超過 k 就 Dequeue 最小）→ 剩下的就是答案。fuzz 10 萬組全過。也可用 451/1338 的 bucket 做到 O(n)。"
    }
   ]
  },
  "36": {
   "n": "36",
   "t": "Valid Sudoku",
   "zh": "",
   "slug": "valid-sudoku",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode A&H。想法：列、行、小九宮格各一組 HashSet，一次走完 81 格；小格編號 i/3*3+j/3（寫了多餘的 <3 判斷，結果仍正確）。fuzz 20 萬筆全過，一次就對。"
    }
   ]
  },
  "344": {
   "n": "344",
   "t": "Reverse String",
   "zh": "反转字符串",
   "slug": "reverse-string",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Two Pointers 章第一題。第一版用 Array.Reverse 不算，改成左右指針交換、left<right 停。fuzz 10 萬筆全過。"
    }
   ]
  },
  "27": {
   "n": "27",
   "t": "Remove Element",
   "zh": "移除元素",
   "slug": "remove-element",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-13",
     "kind": "練習",
     "level": "靠引導",
     "note": "後來改快慢指針（一個變數記放到第幾格、不是 val 就覆蓋過去）寫完，20 萬組 fuzz 全過。選了兩頭夾（left/right 交換），卡在邊界：① while left<right 導致最後一格沒檢查（[2] val=1 回 0）② 內層 while 只擋 right>0，right 退過 left 再交換把 val 換回前面（[2,3,3] val=3 → [3,2,3]）。另外搞不懂 judge 為何 Expected 顯示陣列（它印 nums 前 k 格）。AI 失誤：讀到舊版 code、太晚解釋 judge、太晚建議換寫法，使用者情緒失控，先停。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "靠引導",
     "note": "隔天閉卷重寫。第一版條件寫反：遇到 == val 才動作，還從 nums[left] 抄回 nums[i]（[1] val=2 回 0）。使用者問『是要找與 val 相等的？』，AI 講『找不等於 val 的、寫到 left、left++』後一次改對，fuzz 全過。283 昨晚獨立用出同一招，但換成 27 就把『留哪些』搞反。"
    },
    {
     "date": "2026-11-15",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題複習。快慢指針：left＝下一個寫入位置，nums[i]!=val 就寫到 nums[left++]，條件和方向都對了；20 萬組 fuzz 0 錯。"
    },
    {
     "date": "2026-11-18",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題清單 2/3。快慢指針：left＝下一個寫入位置，nums[i]!=val 就寫到 nums[left] 再 left++。一次就對，fuzz 30 萬筆全過。"
    }
   ]
  },
  "977": {
   "n": "977",
   "t": "Squares of a Sorted Array",
   "zh": "有序数组的平方",
   "slug": "squares-of-a-sorted-array",
   "d": "E",
   "st": "y26",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-13",
     "kind": "練習",
     "level": "有小提示",
     "note": "Two Pointers 章。自己的想法是分正負情況處理，方向被打斷；AI 提示『平方最大一定在頭或尾、從結果尾端往前填』後一次寫對，30 萬組 fuzz（含全負數）0 mismatch。小地方：Math.Pow 走 double 再轉 int，直接 x*x 較好；idx>=0 條件多餘。同晚 27 卡很久、情緒很差，自評『簡單題想不到＝沒天份』。"
    }
   ]
  },
  "26": {
   "n": "26",
   "t": "Remove Duplicates from Sorted Array",
   "zh": "",
   "slug": "remove-duplicates-from-sorted-array",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "練習",
     "level": "靠引導",
     "note": "Two Pointers 章，接在 27、977 後的深夜。關鍵『已排序→重複的一定相鄰、跟前一個比』是自己想到；第一版寫的位置從 0 開始、多了 left=i 和內層 while，[1] 回 0。AI 直接講三處改法後寫完，20 萬組 fuzz 全過。使用者情緒很低：『沒有一題是自己寫的』。原地改陣列的 index（寫到第幾格）是當前弱點，27/26/283/80 同一招，隔天要閉卷再寫。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天閉卷重寫，緊接 27 閉卷之後。一次寫對：left 從 1 開始、跟前一格比、不同就寫到 nums[left++]。20 萬組 fuzz 0 mismatch。昨晚靠引導的三處（起點 1、比前一個、不要內層 while）都自己寫出來。"
    }
   ]
  },
  "283": {
   "n": "283",
   "t": "Move Zeroes",
   "zh": "",
   "slug": "move-zeroes",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "緊接 27/26 之後使用者主動要『類似的一題』。沒講想法直接寫，一次寫對：left 記寫到第幾格，非 0 就跟 nums[left] 交換、left++。20 萬組 fuzz 0 mismatch。同一招（寫入位置變數）當晚就自己用出來了。"
    }
   ]
  },
  "11": {
   "n": "11",
   "t": "Container With Most Water",
   "zh": "",
   "slug": "container-with-most-water",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Two Pointers 章題庫最後一題（對撞型）。沒講想法直接寫，一次寫對：兩頭夾、面積＝min 高×寬、短的那邊往內移。20 萬組 fuzz（對暴力解）0 mismatch，含 10 萬格大陣列。"
    },
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同日第二次（傍晚，當 NeetCode TP 章測驗）。一次寫對，fuzz 0 mismatch。"
    }
   ]
  },
  "125": {
   "n": "125",
   "t": "Valid Palindrome",
   "zh": "",
   "slug": "valid-palindrome",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Two Pointers 章 NeetCode 測驗。題意要 AI 解釋（只留字母和數字、忽略大小寫，數字也算），解法沒給提示。三版：① 比完沒移動 left/right（\"aa\" 無窮迴圈）② 改用 for i，交叉後還繼續比（\"a.a\" 回 false）③ 改回 while(left<right)，跳過無效字元、比完兩邊各移一格，全 ASCII 可印字元 fuzz 0 mismatch。只靠反例改。使用者：『這一題好搞人』。"
    }
   ]
  },
  "167": {
   "n": "167",
   "t": "Two Sum II - Input Array Is Sorted",
   "zh": "",
   "slug": "two-sum-ii-input-array-is-sorted",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Two Pointers 章 NeetCode 測驗（Hard 跳過後的最後一題）。只問題意（保證唯一解、1-based），一次寫對：兩頭夾，和太大 right--、太小 left++。fuzz 0 mismatch。複雜度 O(n)/O(1) 正確。"
    }
   ]
  },
  "232": {
   "n": "232",
   "t": "Implement Queue using Stacks",
   "zh": "用栈实现队列",
   "slug": "implement-queue-using-stacks",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Stack 章題庫第一題。一個 stack＋_head 變數記隊頭：Push O(1)、Peek 直接回 _head；Pop 每次把整個 stack 倒到暫存 stack、取底、再倒回去（O(n)）。20 萬組隨機操作 fuzz 0 mismatch。正確，但不是標準解：兩個 stack（in/out），out 空了才整批倒，攤還 O(1)。"
    },
    {
     "date": "2026-11-14",
     "kind": "練習",
     "level": "靠引導",
     "note": "改寫成攤還 O(1) 版：in/out 兩個 stack，Push 只進 in，Pop/Peek 在 out 空時才把 in 整批倒過去。兩 stack 分工是 AI 講的；『攤還』AI 講了好幾輪才講清楚（最後用逐步操作表），使用者很不滿解說品質。fuzz 0 mismatch。使用者疑問：單次最糟仍 O(n)，算不算 O(1)。"
    }
   ]
  },
  "225": {
   "n": "225",
   "t": "Implement Stack using Queues",
   "zh": "用队列实现栈",
   "slug": "implement-stack-using-queues",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "Stack 章題庫。方向自己想對：一個 queue＋_head 記頂；Pop 把前 n-1 個搬到新 queue、最後一個就是答案。bug：① 只剩 2 個時 queue.Peek() 空 queue 例外（push1,push2,pop）② 新 top 取成 queue.Peek()（最舊的），應該是倒數第二個（push1..3,pop,top 回 1）。②使用者問哪裡錯，AI 指出位置後改成 _in.Peek()，fuzz 0 mismatch。 複雜度 Push/Top/Empty O(1)、Pop O(n) 正確。follow-up（只用一個 queue：前 n-1 個轉到尾巴）AI 講了做法，使用者說『技巧題過兩週會忘』，沒寫，跳過。"
    }
   ]
  },
  "20": {
   "n": "20",
   "t": "Valid Parentheses",
   "zh": "有效的括号",
   "slug": "valid-parentheses",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Stack 章題庫。沒講想法直接寫，一次寫對：dict 存「閉→開」，開括號 push，閉括號時空 stack 回 false、pop 出來不配對回 false，最後 stack 要空。30 萬組 fuzz 0 mismatch。"
    },
    {
     "date": "2026-11-16",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode Stack 測驗。沒有提示，dict 存閉括號對應的開括號；遇開括號 push，遇閉括號先擋空 stack、再 pop 比對，收尾確認 stack 為空。30 萬組隨機括號字串對照標準解，0 mismatch。使用 Stack<int> 接 char 會隱式轉型，結果正確；Stack<char> 語意更清楚。"
    }
   ]
  },
  "1047": {
   "n": "1047",
   "t": "Remove All Adjacent Duplicates In String",
   "zh": "删除字符串中的所有相邻重复项",
   "slug": "remove-all-adjacent-duplicates-in-string",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-14",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Stack 章題庫。自己聯想到 26/27 的讀寫指標，用 stack 寫：跟頂端相同就 pop，否則 push，最後倒進 char[] 從後往前填。一次寫對，20 萬組 fuzz 0 mismatch。"
    }
   ]
  },
  "1475": {
   "n": "1475",
   "t": "Final Prices With a Special Discount in a Shop",
   "zh": "",
   "slug": "final-prices-with-a-special-discount-in-a-shop",
   "d": "E",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-16",
     "kind": "練習",
     "level": "獨立",
     "note": "單調堆疊 Easy 暖身。只解釋題意，沒有演算法提示；自己用 stack 存 index，遇到第一個較小或相等價格就結算折扣，並用 i-- 讓同一個價格繼續處理前面的 index。20 萬組隨機測試對照 O(n²) 暴力解，0 mismatch。"
    }
   ]
  },
  "739": {
   "n": "739",
   "t": "Daily Temperatures",
   "zh": "每日温度",
   "slug": "daily-temperatures",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-15",
     "kind": "練習",
     "level": "有小提示",
     "note": "Stack 章單調堆疊。自己想到單調堆疊（後一天檢查前一天），原本放溫度、算不出天數；問 agent 才知道堆疊放 index。寫法：當天比 top 大就 pop 並填答案、i-- 重比。20 萬組 fuzz 0 錯。要隔天閉卷重寫。"
    },
    {
     "date": "2026-11-16",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode Stack 測驗。隔天閉卷重寫，沒有提示；stack 正確保存 index，當天溫度較高就 pop、填入 index 距離，並用 i-- 讓同一天繼續結算前面的 index。20 萬組隨機溫度陣列對照 O(n²) 暴力解，0 mismatch。"
    }
   ]
  },
  "496": {
   "n": "496",
   "t": "Next Greater Element I",
   "zh": "下一个更大元素I",
   "slug": "next-greater-element-i",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-15",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Stack 章單調堆疊，739 之後換題。想法自己講出：先對 nums2 用單調堆疊算每個數的下一個更大值存 dict，再用 nums1 查表、查不到給 -1。一次過，20 萬組 fuzz 0 錯。"
    }
   ]
  },
  "503": {
   "n": "503",
   "t": "Next Greater Element II",
   "zh": "下一个更大元素II",
   "slug": "next-greater-element-ii",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-15",
     "kind": "練習",
     "level": "靠引導",
     "note": "Stack 章單調堆疊（環狀版）。第一輪照 496 寫對；方向「處理最後 stack 剩下的」自己想到，但剩下的拿來彼此比 index → 無窮迴圈（反例 [3,3]）。「從 nums[0] 正序再掃一次去比」是我講的。之後內層找到答案沒 break、被蓋回 -1（反例 [3,1]）。修完 fuzz 0 錯。卡點：環狀＝剩下的要回頭跟陣列開頭比。隔 ≥2 天閉卷重寫。"
    },
    {
     "date": "2026-11-17",
     "kind": "閉卷",
     "level": "獨立",
     "note": "上次靠引導的環狀，這次自己想：先跑一次單調棧，殘留在棧裡的再從 nums[0] 線性找第一個比它大的。fuzz 20 萬筆全過。正確但最壞 O(n²)（全部相同時每個殘留都掃整個陣列，n=1e5 跑 4.7 秒；題目 n≤1e4 所以會 AC）。"
    },
    {
     "date": "2026-11-17",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "優化到 O(n)：第二輪再跑一次單調棧，只 pop 不 push。提示：我指出瓶頸是「每個殘留元素各自從頭掃」，使用者自己想到再跑一次單棧。bug：pop 後寫到 nums[pop] 而不是 ans[pop]，反例 [2,1]。fuzz 20 萬筆全過，全相同 n=1e5 1ms。"
    }
   ]
  },
  "853": {
   "n": "853",
   "t": "Car Fleet",
   "zh": "",
   "slug": "car-fleet",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-16",
     "kind": "練習",
     "level": "靠引導",
     "note": "Stack 章 NeetCode 測驗，原本當冷測（11-15 深夜、已練 9 小時）。自己想到：(target-position)/speed＝各自抵達時間、車隊頭放 stack；處理順序與先按位置排列是引導得到的。最終用 bucket 依位置由近到遠掃，stack 保存車隊頭；釐清距離÷速度是抵達時間、後車時間 <= 前車時間才會合併，並改用 double 除法。20 萬組隨機測試對照排序標準解，0 mismatch。"
    },
    {
     "date": "2026-11-16",
     "kind": "閉卷",
     "level": "獨立",
     "note": "同日 NeetCode 再次重寫，作答途中沒有提示。自行用 bucket 依位置由近到遠處理，double 計算抵達時間，後車時間 <= 前車隊時間就合併，否則 push 成新車隊。20 萬組隨機測試對照排序標準解，0 mismatch。同日重寫只算短期驗收，仍需間隔後才能證明留存。"
    },
    {
     "date": "2026-11-18",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔 2 天閉卷。沒用排序，改用 position 當 index 開 bucket（位置不重複且 < target），從靠終點往回掃，到達時間 <= 棧頂就併入、否則 push。fuzz 30 萬筆全過。bucket 版時間 O(n + target)，空間 O(target)。"
    }
   ]
  },
  "704": {
   "n": "704",
   "t": "Binary Search",
   "zh": "二分查找",
   "slug": "binary-search",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-17",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Binary Search 章第一題。閉區間 left<=right、mid±1，一次就對。fuzz 30 萬筆全過。複雜度 O(log n)/O(1) 答對。"
    }
   ]
  },
  "35": {
   "n": "35",
   "t": "Search Insert Position",
   "zh": "",
   "slug": "search-insert-position",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-17",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "想法階段兩次說找不到時 left 停在「插入位置前一格」、一次說找到回 mid-1；我給 [1,3] target=2/3 讓他自己走，改成找到回 mid、找不到回 left。程式一次就對，fuzz 30 萬筆全過。複雜度 O(log n)/O(1) 答對。"
    }
   ]
  },
  "34": {
   "n": "34",
   "t": "Find First and Last Position of Element in Sorted Array",
   "zh": "",
   "slug": "find-first-and-last-position-of-element-in-sorted-array",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-11-18",
     "kind": "閉卷",
     "level": "獨立",
     "note": "兩次二分：找左界 >= 時 right=mid-1、回 left；找右界 <= 時 left=mid+1、回 right。找左界後檢查 left 越界或不等於 target 就回 [-1,-1]。下半部第一版錯（輸出 [5,4]），自己改對，沒看反例。fuzz 30 萬筆全過（含空陣列）。 之後改寫成一個「第一個 >= x」函式呼叫兩次（target、target+1 再減 1），fuzz 30 萬筆全過。"
    },
    {
     "date": "2026-12-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "重寫，用同一個函式找 target 和 target+1 的左界。本輪只確認題意。C# 原檔與線性搜尋比對 10 萬組全過，含空陣列、重複值與 10 萬個相同元素。"
    }
   ]
  },
  "69": {
   "n": "69",
   "t": "Sqrt(x)",
   "zh": "",
   "slug": "sqrtx",
   "d": "E",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-18",
     "kind": "練習",
     "level": "有小提示",
     "note": "Binary Search 邊界加練。AI 只在作答前提醒平方計算要注意溢位；使用者自行寫出閉區間二分，命中平方數就回 mid，否則結束後回 right（最大的平方不超過 x 的整數）。固定極值與 30 萬組隨機測試 0 mismatch。"
    }
   ]
  },
  "74": {
   "n": "74",
   "t": "Search a 2D Matrix",
   "zh": "",
   "slug": "search-a-2d-matrix",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-19",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode Binary Search 測驗。兩次二分：先對每列第一個數找「最後一個 <= target 的列」（回 right，<0 就 false），再在該列二分。一次就對，fuzz 30 萬筆全過。複雜度 O(log m + log n)＝O(log mn)、O(1)。 之後改寫成攤平一次二分（列＝mid/n、行＝mid%n；為什麼除 n 是問來的），fuzz 30 萬筆全過。"
    }
   ]
  },
  "875": {
   "n": "875",
   "t": "Koko Eating Bananas",
   "zh": "",
   "slug": "koko-eating-bananas",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-19",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "NeetCode Binary Search 測驗。自行想到對每小時吃香蕉速度做二分，每個速度加總 ceil(pile/k) 時數；超時往右、能完成就往左找最小速度，核心方向正確。第一版把 left 設成最小堆，反例單堆 312884470、h=312884469 時漏掉速度 2；AI 指出速度下界應為 1，並提醒 total 用 long。修正後固定案例與 30 萬組隨機測試對照暴力解 0 mismatch。"
    },
    {
     "date": "2026-11-20",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天閉卷重寫。left=1、right=最大堆、能完成就往左回 left，方向都對。bug：sum 用 int 溢位，反例三堆各約 9.5 億、h≈9.9 億，預期 3 得 1；自己改成 long。fuzz 20 萬筆（含大數）全過。上次同樣被提醒 long，這次仍漏。"
    }
   ]
  },
  "162": {
   "n": "162",
   "t": "Find Peak Element",
   "zh": "",
   "slug": "find-peak-element",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-24",
     "kind": "練習",
     "level": "靠引導",
     "note": "初版比較左鄰時越界，後續移動邊界也曾卡住或丟掉峰。經引導比較右鄰並釐清上坡與下坡的更新方向；使用者回報完成。"
    },
    {
     "date": "2026-11-25",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天閉卷重寫，本輪未給提示。比較 mid 與右鄰，範圍收斂後回傳索引。依此邏輯窮舉長度 1～9 的 511 種坡向組合，皆回傳合法峰值。"
    }
   ]
  },
  "540": {
   "n": "540",
   "t": "Single Element in a Sorted Array",
   "zh": "",
   "slug": "single-element-in-a-sorted-array",
   "d": "M",
   "st": "y26",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-24",
     "kind": "練習",
     "level": "有小提示",
     "note": "自行想到用索引奇偶判斷配對。看到反例後保留 mid 並補上奇數位分支。最後精簡邊界判斷。"
    }
   ]
  },
  "658": {
   "n": "658",
   "t": "Find K Closest Elements",
   "zh": "",
   "slug": "find-k-closest-elements",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-25",
     "kind": "練習",
     "level": "靠引導",
     "note": "先自行用二分找插入點，再從兩側選數；依提示修正候選、平手及邊界。第二版在引導下改為二分窗口起點，理解右界為 n-k，完成後小陣列對照通過。"
    },
    {
     "date": "2026-12-02",
     "kind": "閉卷",
     "level": "靠引導",
     "note": "距上次 7 天，閉卷重寫。想不起做法，先自己提出兩頭往內縮的雙指針（方向對，沒寫）；使用者要求先講二分，二分窗口起點、比 arr[m] 與 arr[m+k] 由 AI 講解。寫的時候錯：距離跟 k 比、比 arr[r]／arr[r+k]（越界）、r=m-1、只回一個數，依行號指出後改正；最後用 Math.Abs，反例 [0,0,0,1] k=1 x=2，改成 x-arr[m] 對 arr[m+k]-x 不取絕對值。最終版 30 萬組 fuzz 0 mismatch。卡點：起點是索引不是值、為何 l=m+1 可丟 m、絕對值看不出在 x 哪側。"
    }
   ]
  },
  "33": {
   "n": "33",
   "t": "Search in Rotated Sorted Array",
   "zh": "",
   "slug": "search-in-rotated-sorted-array",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-25",
     "kind": "練習",
     "level": "靠引導",
     "note": "NeetCode Binary Search 測驗，舊題重寫。起初直接依 nums[mid] 與 target 大小移動，未先判斷有序半邊；也曾漏掉 mid 命中、同輪用兩個獨立 if 同時移動左右界。AI 先用最小反例逐項指出，後改為完整引導：先以 nums[left] <= nums[mid] 判斷左半有序，再用端點範圍決定 target 是否在該半；右半分支最後將 nums[mid] < target 誤寫成 >，經直接指出修正。C# 編譯通過，30 萬組隨機嚴格遞增旋轉陣列（含存在與不存在的 target）0 mismatch。本輪不算獨立完成。"
    },
    {
     "date": "2026-11-26",
     "kind": "閉卷",
     "level": "有小提示",
     "note": "隔天閉卷。主架構自己寫出：mid 命中、判有序半邊、target 在有序半範圍內就進去否則去另一半，兩半的範圍條件都對。bug 兩個：① 判左半有序用 nums[l]<nums[m]，l==m 時誤進右半，反例 [3,1] t=1，我帶手算指出等號問題 ② 迴圈後回 nums[l]==target 會越界，反例 [0] t=-1，我說明走出迴圈即沒找到。改完 fuzz 30 萬筆 0 mismatch。"
    },
    {
     "date": "2026-11-26",
     "kind": "練習",
     "level": "有小提示",
     "note": "同日第二次重寫。範圍條件、等號、return -1 都對；bug 是把 nums[m]==target 放進左半分支，走右半時漏檢命中，反例 [2,0,1] t=0，我帶手算指出位置。改回迴圈開頭後與前版相同（fuzz 30 萬筆 0 mismatch）。"
    },
    {
     "date": "2026-12-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "距上次 6 天，本輪獨立重寫。長度 1～32 的所有旋轉位置及 10 萬組隨機測試，結果均與線性搜尋一致。"
    },
    {
     "date": "2026-12-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "到期閉卷重寫，作答前未給提示。C# 原檔與線性搜尋對拍 123,942 組全過，涵蓋小陣列所有旋轉位置、10 萬組隨機測試與長度 5,000 的邊界測試。"
    },
    {
     "date": "2026-12-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "難題第三次到期閉卷（3/3，距上次 7 天），從難題清單畢業。先判哪半有序（nums[l] <= nums[m] 等號歸左），再看 target 是否落在有序那半的端點範圍內。1,161,000 組（長度 1～9、所有旋轉位置、命中與不命中的 target）測試全過。"
    }
   ]
  },
  "852": {
   "n": "852",
   "t": "Peak Index in a Mountain Array",
   "zh": "",
   "slug": "peak-index-in-a-mountain-array",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-11-25",
     "kind": "閉卷",
     "level": "獨立",
     "note": "二分換皮題（同 162），沒看過、零提示。l<r，arr[m]>arr[m+1] 時 r=m 保留 mid、否則 l=m+1，回 l。一次就對，fuzz 30 萬筆 0 mismatch。"
    }
   ]
  },
  "1456": {
   "n": "1456",
   "t": "Maximum Number of Vowels in a Substring of Given Length",
   "zh": "",
   "slug": "maximum-number-of-vowels-in-a-substring-of-given-length",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-02",
     "kind": "閉卷",
     "level": "獨立",
     "note": "陌生 Medium。只釐清母音和題意，自己寫出固定長度滑窗，使用者回報提交通過。C# 原檔與暴力解對拍 10 萬組全過。 12-03 整理同一解法：以左右索引計算視窗長度，改用 IsVowel 直接判斷母音。新版再與暴力解對拍 10 萬組全過。"
    }
   ]
  },
  "735": {
   "n": "735",
   "t": "Asteroid Collision",
   "zh": "",
   "slug": "asteroid-collision",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-03",
     "kind": "閉卷",
     "level": "獨立",
     "note": "陌生 Medium，只釐清碰撞規則，自己提出 stack 並寫完。撞掉棧頂時以 i-- 讓當前小行星繼續碰撞，10 萬組隨機測試與逐次碰撞模擬一致。"
    }
   ]
  },
  "3": {
   "n": "3",
   "t": "Longest Substring Without Repeating Characters",
   "zh": "",
   "slug": "longest-substring-without-repeating-characters",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-03",
     "kind": "閉卷",
     "level": "獨立",
     "note": "滑動窗口二刷，只釐清輸入可能包含哪些字元。自行用字元計數維護窗口，遇重複就縮左界。C# 原檔通過 97,656 組窮舉、10 萬組隨機對拍及 2 組長度 50,000 的邊界測試。自行答對時間 O(n)、空間 O(m)，m 為輸入中不同字元的數量。題目字元集固定時，空間也可視為 O(1)。"
    }
   ]
  },
  "1004": {
   "n": "1004",
   "t": "Max Consecutive Ones III",
   "zh": "",
   "slug": "max-consecutive-ones-iii",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-03",
     "kind": "閉卷",
     "level": "獨立",
     "note": "Sliding Window 題庫。只解釋題意，零提示。for 擴張右界；遇到 0 且額度用完時 while 收左界（左界跨過 0 才還額度），再扣額度、算長度。我把 C# 原檔照原樣改成 Python，跑 30 萬組暴力對拍和 10^5 長度大陣列，全部通過。"
    }
   ]
  },
  "904": {
   "n": "904",
   "t": "Fruit Into Baskets",
   "zh": "",
   "slug": "fruit-into-baskets",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-04",
     "kind": "閉卷",
     "level": "獨立",
     "note": "自己提出按種類計數，注意到題目要求連續。初版用集合，AI 回報反例時，使用者表示已知道該問題。自行完成字典計數版，舊失敗案例回傳 5，10 萬組隨機測試與暴力解一致。"
    }
   ]
  },
  "567": {
   "n": "567",
   "t": "Permutation in String",
   "zh": "",
   "slug": "permutation-in-string",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-06",
     "kind": "閉卷",
     "level": "獨立",
     "note": "滑動窗口二刷。只釐清題意，使用者自行完成，以 26 格陣列計字母配額，遇到超額就縮左界。C# 原檔通過 43,560 組窮舉、10 萬組隨機對拍及 3 組長度上限附近的測試。"
    }
   ]
  },
  "424": {
   "n": "424",
   "t": "Longest Repeating Character Replacement",
   "zh": "",
   "slug": "longest-repeating-character-replacement",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-06",
     "kind": "練習",
     "level": "靠引導",
     "note": "六月 AC 後重寫。釐清題意後，使用者自行看出範例的兩種換法。應使用者詢問以前的做法，AI 提醒固定目標字母逐個跑滑窗，類比 1004。使用者自行寫完，略過未出現的字母。C# 原檔通過 183,656 組窮舉、隨機對拍及邊界測試。"
    },
    {
     "date": "2026-12-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "隔天到期閉卷重寫。本輪未給解題提示。自行逐個固定已出現的目標字母跑滑窗，先納入右端字元再縮到合法。C# 原檔通過 83,652 組窮舉、10 萬組隨機對拍及 4 組範例與邊界測試。"
    },
    {
     "date": "2026-12-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "到期重寫，距上次 3 天，本輪未給解題提示。只滑窗檢查有出現過的目標字母。C# 原檔通過 83,652 組窮舉、10 萬組隨機對拍與 2 組最大長度測試。難題複習 2/3，下次 12-17。"
    },
    {
     "date": "2026-12-21",
     "kind": "閉卷",
     "level": "獨立",
     "note": "到期後重寫，距上次 11 天，本輪未給解題提示。沿用逐個目標字母的滑窗，找到整串長度時提早結束。C# 原檔通過 183,654 組測試。難題複習 3/3，畢業。"
    }
   ]
  },
  "121": {
   "n": "121",
   "t": "Best Time to Buy and Sell Stock",
   "zh": "买卖股票的最佳时机",
   "slug": "best-time-to-buy-and-sell-stock",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "NeetCode Sliding Window 測驗，本輪未給解題提示。自行維護最低買入價的索引與目前最大利潤。C# 原檔通過 87,380 組窮舉、10 萬組隨機暴力對拍，以及 2 組長度 100,000 的邊界測試。"
    }
   ]
  },
  "203": {
   "n": "203",
   "t": "Remove Linked List Elements",
   "zh": "移除链表元素",
   "slug": "remove-linked-list-elements",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-07",
     "kind": "閉卷",
     "level": "獨立",
     "note": "鏈結串列基石題閉卷重寫，本輪無解題提示。自行用虛擬頭節點跳過符合條件的下一個節點，連續刪除時保留前一個節點。C# 原檔通過 39,364 組窮舉、10 萬組隨機測試及 3 組長度 10,000 的邊界測試。"
    }
   ]
  },
  "206": {
   "n": "206",
   "t": "Reverse Linked List",
   "zh": "翻转链表",
   "slug": "reverse-linked-list",
   "d": "E",
   "st": "grad",
   "r": [
    false,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-08",
     "kind": "閉卷",
     "level": "獨立",
     "note": "鏈結串列基石題閉卷重寫，本輪無解題提示。自行用遞迴反轉，答對時間 O(n)、遞迴堆疊空間 O(n)。C# 原檔通過 29,524 組窮舉、10 萬組隨機對拍及 2 組長度 5,000 的測試，核對原節點的反向順序與尾端。"
    }
   ]
  },
  "24": {
   "n": "24",
   "t": "Swap Nodes in Pairs",
   "zh": "两两交换链表中的节点",
   "slug": "swap-nodes-in-pairs",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-10",
     "kind": "閉卷",
     "level": "獨立",
     "note": "鏈結串列題庫閉卷重寫，本輪無解題提示。自行用迴圈交換相鄰節點，將上一對的尾端接到交換後的新頭，保留單獨落在尾端的節點。C# 原檔通過 29,524 組窮舉、10 萬組隨機對拍及長度 99、100 的測試，核對原節點順序與尾端。"
    }
   ]
  },
  "19": {
   "n": "19",
   "t": "Remove Nth Node From End of List",
   "zh": "删除链表的倒数第N个节点",
   "slug": "remove-nth-node-from-end-of-list",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-11",
     "kind": "閉卷",
     "level": "獨立",
     "note": "鏈結串列題庫閉卷重寫，無解題提示。自行用遞迴回程從尾端計數，略過目標節點並把其餘節點接回去。完成後討論迴圈版，AI 提到雙指標間距，使用者提出快慢指標，確認起點、步數與停止位置後自行實作。兩個 C# 版本各通過 350,989 組測試，核對留下的原節點順序與尾端。"
    }
   ]
  },
  "160": {
   "n": "160",
   "t": "Intersection of Two Linked Lists",
   "zh": "",
   "slug": "intersection-of-two-linked-lists",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-12",
     "kind": "閉卷",
     "level": "獨立",
     "note": "2026 第一次寫。只釐清題意（回傳節點本身、值可重複、O(1) 是 Follow-up）與 Dictionary<ListNode,…> 預設按參照取 hash。暴力 O(m·n) → 雜湊存 A 的節點、走 B 找第一個命中，自己寫完。B 的節點也加進 dict（多餘但無害）。6,480 組隨機 Y 形串列測試全過。O(1) 雙指針版還沒做。"
    }
   ]
  },
  "142": {
   "n": "142",
   "t": "Linked List Cycle II",
   "zh": "环形链表II",
   "slug": "linked-list-cycle-ii",
   "d": "M",
   "st": "grad",
   "r": [
    true,
    true,
    true
   ],
   "ev": [
    {
     "date": "2026-12-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "只釐清回傳什麼（無環回 null、有環回入環第一個節點）。自己提出 Floyd：快慢指針相遇後，一個回頭、同速走到入口。bug：相遇判斷放在移動前，第一輪兩指針都在 head 直接 break，永遠回傳 head；靠反例 [1]、[1,2]（無環）和手算追蹤，改成先移動再比較。長度 0～12、所有入環位置共 91 種形狀全過。"
    }
   ]
  },
  "21": {
   "n": "21",
   "t": "Merge Two Sorted Lists",
   "zh": "",
   "slug": "merge-two-sorted-lists",
   "d": "E",
   "st": "grad",
   "r": [
    true,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-13",
     "kind": "閉卷",
     "level": "獨立",
     "note": "沒有任何提示，自己寫完。做法：選頭較小的那條當主串，把另一條的節點逐個插進主串的 prev/curr 之間；不用 dummy。使用者覺得這題對自己很難、寫得辛苦。200,000 組隨機（含空串、重複值）測試全過。"
    }
   ]
  },
  "92": {
   "n": "92",
   "t": "Reverse Linked List II",
   "zh": "",
   "slug": "reverse-linked-list-ii",
   "d": "M",
   "st": "grad",
   "r": [
    false,
    false,
    true
   ],
   "ev": [
    {
     "date": "2026-12-16",
     "kind": "閉卷",
     "level": "獨立",
     "note": "只釐清題目的位置參數、範例和合法範圍，並協助設定 VS Code 偵錯。使用者自行以遞迴反轉指定區間，確認整體方向後，自行找出後置 ++ 傳入舊值的問題，改為傳入加 1 後的位置。Neovim 的 C# 原檔通過 2,600 組區間窮舉、10 萬組隨機測試與 3 組長度 500 的邊界測試，核對原節點順序與尾端。"
    }
   ]
  }
 },
 "roadmap": {
  "nodes": [
   {
    "id": "ah",
    "en": "Arrays & Hashing",
    "zh": "陣列與雜湊",
    "bank": [
     "242",
     "1002",
     "349",
     "202",
     "1",
     "454",
     "383",
     "238",
     "560"
    ],
    "nc": [
     "217",
     "242",
     "1",
     "49",
     "347",
     "271",
     "238",
     "36",
     "128"
    ]
   },
   {
    "id": "tp",
    "en": "Two Pointers",
    "zh": "雙指針",
    "bank": [
     "344",
     "27",
     "977",
     "11",
     "283",
     "26",
     "15",
     "18"
    ],
    "nc": [
     "125",
     "167",
     "15",
     "11",
     "42"
    ]
   },
   {
    "id": "stack",
    "en": "Stack",
    "zh": "堆疊",
    "bank": [
     "232",
     "225",
     "20",
     "1047",
     "71",
     "150",
     "1475",
     "739",
     "496",
     "503",
     "901"
    ],
    "nc": [
     "20",
     "155",
     "150",
     "739",
     "853",
     "84"
    ]
   },
   {
    "id": "bs",
    "en": "Binary Search",
    "zh": "二分搜尋",
    "bank": [
     "704",
     "35",
     "34"
    ],
    "nc": [
     "704",
     "74",
     "875",
     "153",
     "33",
     "981",
     "4"
    ]
   },
   {
    "id": "sw",
    "en": "Sliding Window",
    "zh": "滑動視窗",
    "bank": [
     "209",
     "3",
     "1004",
     "904",
     "438",
     "567",
     "424",
     "76",
     "239"
    ],
    "nc": [
     "121",
     "3",
     "424",
     "567",
     "76",
     "239"
    ]
   },
   {
    "id": "ll",
    "en": "Linked List",
    "zh": "鏈結串列",
    "bank": [
     "203",
     "707",
     "206",
     "92",
     "24",
     "19",
     "160",
     "142",
     "146"
    ],
    "nc": [
     "206",
     "21",
     "143",
     "19",
     "138",
     "2",
     "141",
     "287",
     "146",
     "23",
     "25"
    ]
   },
   {
    "id": "trees",
    "en": "Trees",
    "zh": "樹",
    "bank": [
     "144",
     "94",
     "145",
     "102",
     "226",
     "101",
     "104",
     "111",
     "222",
     "110",
     "543",
     "257",
     "404",
     "513",
     "112",
     "106",
     "654",
     "617",
     "700",
     "98",
     "530",
     "501",
     "236",
     "235",
     "701",
     "450",
     "669",
     "108",
     "538"
    ],
    "nc": [
     "226",
     "104",
     "543",
     "110",
     "100",
     "572",
     "235",
     "102",
     "199",
     "1448",
     "98",
     "230",
     "105",
     "124",
     "297"
    ]
   },
   {
    "id": "tries",
    "en": "Tries",
    "zh": "字典樹",
    "bank": [],
    "nc": [
     "208",
     "211",
     "212"
    ]
   },
   {
    "id": "heap",
    "en": "Heap / Priority Queue",
    "zh": "堆積",
    "bank": [
     "215",
     "347"
    ],
    "nc": [
     "703",
     "1046",
     "973",
     "215",
     "621",
     "355",
     "295"
    ]
   },
   {
    "id": "bt",
    "en": "Backtracking",
    "zh": "回溯",
    "bank": [
     "77",
     "216",
     "17",
     "39",
     "40",
     "22",
     "79",
     "698",
     "131",
     "93",
     "78",
     "90",
     "491",
     "46",
     "47",
     "332",
     "51",
     "37"
    ],
    "nc": [
     "78",
     "39",
     "46",
     "90",
     "40",
     "79",
     "131",
     "17",
     "51"
    ]
   },
   {
    "id": "graphs",
    "en": "Graphs",
    "zh": "圖",
    "bank": [
     "200",
     "695",
     "130",
     "417",
     "994",
     "207",
     "210",
     "547",
     "684",
     "127"
    ],
    "nc": [
     "200",
     "133",
     "695",
     "417",
     "130",
     "994",
     "286",
     "207",
     "210",
     "684",
     "323",
     "261",
     "127"
    ]
   },
   {
    "id": "dp1",
    "en": "1-D Dynamic Programming",
    "zh": "一維 DP",
    "bank": [
     "509",
     "70",
     "746",
     "343",
     "96",
     "416",
     "1049",
     "494",
     "377",
     "322",
     "279",
     "139",
     "198",
     "213",
     "337",
     "121",
     "123",
     "188",
     "309",
     "714",
     "300",
     "674",
     "392",
     "647"
    ],
    "nc": [
     "70",
     "746",
     "198",
     "213",
     "5",
     "647",
     "91",
     "322",
     "152",
     "139",
     "300",
     "416"
    ]
   },
   {
    "id": "intervals",
    "en": "Intervals",
    "zh": "區間",
    "bank": [
     "452",
     "435",
     "56"
    ],
    "nc": [
     "57",
     "56",
     "435",
     "252",
     "253",
     "1851"
    ]
   },
   {
    "id": "greedy",
    "en": "Greedy",
    "zh": "貪心",
    "bank": [
     "455",
     "376",
     "53",
     "122",
     "55",
     "45",
     "1005",
     "134",
     "135",
     "860",
     "406",
     "763",
     "738",
     "968"
    ],
    "nc": [
     "53",
     "55",
     "45",
     "134",
     "846",
     "1899",
     "763",
     "678"
    ]
   },
   {
    "id": "adv",
    "en": "Advanced Graphs",
    "zh": "進階圖",
    "bank": [
     "743",
     "787"
    ],
    "nc": [
     "332",
     "1584",
     "743",
     "778",
     "269",
     "787"
    ]
   },
   {
    "id": "dp2",
    "en": "2-D Dynamic Programming",
    "zh": "二維 DP",
    "bank": [
     "62",
     "63",
     "474",
     "518",
     "1143",
     "1035",
     "718",
     "115",
     "583",
     "72",
     "516"
    ],
    "nc": [
     "62",
     "1143",
     "309",
     "518",
     "494",
     "97",
     "329",
     "115",
     "72",
     "312",
     "10"
    ]
   },
   {
    "id": "bit",
    "en": "Bit Manipulation",
    "zh": "位元運算",
    "bank": [],
    "nc": [
     "136",
     "191",
     "338",
     "190",
     "268",
     "371",
     "7"
    ]
   },
   {
    "id": "math",
    "en": "Math & Geometry",
    "zh": "數學與幾何",
    "bank": [],
    "nc": [
     "48",
     "54",
     "73",
     "202",
     "66",
     "50",
     "43",
     "2013"
    ]
   }
  ],
  "edges": [
   [
    "ah",
    "tp"
   ],
   [
    "ah",
    "stack"
   ],
   [
    "tp",
    "bs"
   ],
   [
    "tp",
    "sw"
   ],
   [
    "tp",
    "ll"
   ],
   [
    "bs",
    "trees"
   ],
   [
    "ll",
    "trees"
   ],
   [
    "trees",
    "tries"
   ],
   [
    "trees",
    "heap"
   ],
   [
    "trees",
    "bt"
   ],
   [
    "bt",
    "graphs"
   ],
   [
    "bt",
    "dp1"
   ],
   [
    "heap",
    "intervals"
   ],
   [
    "heap",
    "greedy"
   ],
   [
    "heap",
    "adv"
   ],
   [
    "graphs",
    "adv"
   ],
   [
    "graphs",
    "dp2"
   ],
   [
    "dp1",
    "dp2"
   ],
   [
    "dp1",
    "bit"
   ],
   [
    "bit",
    "math"
   ],
   [
    "dp2",
    "math"
   ]
  ],
  "now": "ll",
  "probs": {
   "242": {
    "n": "242",
    "t": "Valid Anagram",
    "zh": "有效的字母异位词",
    "slug": "valid-anagram",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "1002": {
    "n": "1002",
    "t": "Find Common Characters",
    "zh": "查找常用字符",
    "slug": "find-common-characters",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "349": {
    "n": "349",
    "t": "Intersection of Two Arrays",
    "zh": "两个数组的交集",
    "slug": "intersection-of-two-arrays",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "202": {
    "n": "202",
    "t": "Happy Number",
    "zh": "快乐数",
    "slug": "happy-number",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "1": {
    "n": "1",
    "t": "Two Sum",
    "zh": "两数之和",
    "slug": "two-sum",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "454": {
    "n": "454",
    "t": "4Sum II",
    "zh": "四数相加II",
    "slug": "4sum-ii",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "383": {
    "n": "383",
    "t": "Ransom Note",
    "zh": "赎金信",
    "slug": "ransom-note",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "238": {
    "n": "238",
    "t": "Product of Array Except Self",
    "zh": "",
    "slug": "product-of-array-except-self",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "560": {
    "n": "560",
    "t": "Subarray Sum Equals K",
    "zh": "",
    "slug": "subarray-sum-equals-k",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "217": {
    "n": "217",
    "t": "Contains Duplicate",
    "zh": "",
    "slug": "contains-duplicate",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "49": {
    "n": "49",
    "t": "Group Anagrams",
    "zh": "",
    "slug": "group-anagrams",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "347": {
    "n": "347",
    "t": "Top K Frequent Elements",
    "zh": "前K个高频元素",
    "slug": "top-k-frequent-elements",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "271": {
    "n": "271",
    "t": "Encode and Decode Strings",
    "zh": "",
    "slug": "encode-and-decode-strings",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "付費題"
   },
   "36": {
    "n": "36",
    "t": "Valid Sudoku",
    "zh": "",
    "slug": "valid-sudoku",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "128": {
    "n": "128",
    "t": "Longest Consecutive Sequence",
    "zh": "",
    "slug": "longest-consecutive-sequence",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "344": {
    "n": "344",
    "t": "Reverse String",
    "zh": "反转字符串",
    "slug": "reverse-string",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "27": {
    "n": "27",
    "t": "Remove Element",
    "zh": "移除元素",
    "slug": "remove-element",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "977": {
    "n": "977",
    "t": "Squares of a Sorted Array",
    "zh": "有序数组的平方",
    "slug": "squares-of-a-sorted-array",
    "d": "E",
    "st": "y26",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "11": {
    "n": "11",
    "t": "Container With Most Water",
    "zh": "",
    "slug": "container-with-most-water",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "283": {
    "n": "283",
    "t": "Move Zeroes",
    "zh": "",
    "slug": "move-zeroes",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "26": {
    "n": "26",
    "t": "Remove Duplicates from Sorted Array",
    "zh": "",
    "slug": "remove-duplicates-from-sorted-array",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "15": {
    "n": "15",
    "t": "3Sum",
    "zh": "三数之和",
    "slug": "3sum",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "18": {
    "n": "18",
    "t": "4Sum",
    "zh": "四数之和",
    "slug": "4sum",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "125": {
    "n": "125",
    "t": "Valid Palindrome",
    "zh": "",
    "slug": "valid-palindrome",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "167": {
    "n": "167",
    "t": "Two Sum II - Input Array Is Sorted",
    "zh": "",
    "slug": "two-sum-ii-input-array-is-sorted",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "42": {
    "n": "42",
    "t": "Trapping Rain Water",
    "zh": "接雨水",
    "slug": "trapping-rain-water",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "232": {
    "n": "232",
    "t": "Implement Queue using Stacks",
    "zh": "用栈实现队列",
    "slug": "implement-queue-using-stacks",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "225": {
    "n": "225",
    "t": "Implement Stack using Queues",
    "zh": "用队列实现栈",
    "slug": "implement-stack-using-queues",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "20": {
    "n": "20",
    "t": "Valid Parentheses",
    "zh": "有效的括号",
    "slug": "valid-parentheses",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "1047": {
    "n": "1047",
    "t": "Remove All Adjacent Duplicates In String",
    "zh": "删除字符串中的所有相邻重复项",
    "slug": "remove-all-adjacent-duplicates-in-string",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "71": {
    "n": "71",
    "t": "Simplify Path",
    "zh": "",
    "slug": "simplify-path",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "使用者跳過"
   },
   "150": {
    "n": "150",
    "t": "Evaluate Reverse Polish Notation",
    "zh": "逆波兰表达式求值",
    "slug": "evaluate-reverse-polish-notation",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "1475": {
    "n": "1475",
    "t": "Final Prices With a Special Discount in a Shop",
    "zh": "",
    "slug": "final-prices-with-a-special-discount-in-a-shop",
    "d": "E",
    "st": "y26",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "739": {
    "n": "739",
    "t": "Daily Temperatures",
    "zh": "每日温度",
    "slug": "daily-temperatures",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "496": {
    "n": "496",
    "t": "Next Greater Element I",
    "zh": "下一个更大元素I",
    "slug": "next-greater-element-i",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "503": {
    "n": "503",
    "t": "Next Greater Element II",
    "zh": "下一个更大元素II",
    "slug": "next-greater-element-ii",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "901": {
    "n": "901",
    "t": "Online Stock Span",
    "zh": "",
    "slug": "online-stock-span",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "使用者跳過"
   },
   "155": {
    "n": "155",
    "t": "Min Stack",
    "zh": "",
    "slug": "min-stack",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": "使用者跳過"
   },
   "853": {
    "n": "853",
    "t": "Car Fleet",
    "zh": "",
    "slug": "car-fleet",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "84": {
    "n": "84",
    "t": "Largest Rectangle in Histogram",
    "zh": "柱状图中最大的矩形",
    "slug": "largest-rectangle-in-histogram",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "704": {
    "n": "704",
    "t": "Binary Search",
    "zh": "二分查找",
    "slug": "binary-search",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "35": {
    "n": "35",
    "t": "Search Insert Position",
    "zh": "",
    "slug": "search-insert-position",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "34": {
    "n": "34",
    "t": "Find First and Last Position of Element in Sorted Array",
    "zh": "",
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "74": {
    "n": "74",
    "t": "Search a 2D Matrix",
    "zh": "",
    "slug": "search-a-2d-matrix",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "875": {
    "n": "875",
    "t": "Koko Eating Bananas",
    "zh": "",
    "slug": "koko-eating-bananas",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "153": {
    "n": "153",
    "t": "Find Minimum in Rotated Sorted Array",
    "zh": "",
    "slug": "find-minimum-in-rotated-sorted-array",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "33": {
    "n": "33",
    "t": "Search in Rotated Sorted Array",
    "zh": "",
    "slug": "search-in-rotated-sorted-array",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "981": {
    "n": "981",
    "t": "Time Based Key-Value Store",
    "zh": "",
    "slug": "time-based-key-value-store",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "4": {
    "n": "4",
    "t": "Median of Two Sorted Arrays",
    "zh": "",
    "slug": "median-of-two-sorted-arrays",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "209": {
    "n": "209",
    "t": "Minimum Size Subarray Sum",
    "zh": "长度最小的子数组",
    "slug": "minimum-size-subarray-sum",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "3": {
    "n": "3",
    "t": "Longest Substring Without Repeating Characters",
    "zh": "",
    "slug": "longest-substring-without-repeating-characters",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "1004": {
    "n": "1004",
    "t": "Max Consecutive Ones III",
    "zh": "",
    "slug": "max-consecutive-ones-iii",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "904": {
    "n": "904",
    "t": "Fruit Into Baskets",
    "zh": "",
    "slug": "fruit-into-baskets",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "438": {
    "n": "438",
    "t": "Find All Anagrams in a String",
    "zh": "",
    "slug": "find-all-anagrams-in-a-string",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "567": {
    "n": "567",
    "t": "Permutation in String",
    "zh": "",
    "slug": "permutation-in-string",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "424": {
    "n": "424",
    "t": "Longest Repeating Character Replacement",
    "zh": "",
    "slug": "longest-repeating-character-replacement",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "76": {
    "n": "76",
    "t": "Minimum Window Substring",
    "zh": "",
    "slug": "minimum-window-substring",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "239": {
    "n": "239",
    "t": "Sliding Window Maximum",
    "zh": "滑动窗口最大值",
    "slug": "sliding-window-maximum",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "121": {
    "n": "121",
    "t": "Best Time to Buy and Sell Stock",
    "zh": "买卖股票的最佳时机",
    "slug": "best-time-to-buy-and-sell-stock",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "203": {
    "n": "203",
    "t": "Remove Linked List Elements",
    "zh": "移除链表元素",
    "slug": "remove-linked-list-elements",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "707": {
    "n": "707",
    "t": "Design Linked List",
    "zh": "设计链表",
    "slug": "design-linked-list",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "使用者暫跳"
   },
   "206": {
    "n": "206",
    "t": "Reverse Linked List",
    "zh": "翻转链表",
    "slug": "reverse-linked-list",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "92": {
    "n": "92",
    "t": "Reverse Linked List II",
    "zh": "",
    "slug": "reverse-linked-list-ii",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "24": {
    "n": "24",
    "t": "Swap Nodes in Pairs",
    "zh": "两两交换链表中的节点",
    "slug": "swap-nodes-in-pairs",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "19": {
    "n": "19",
    "t": "Remove Nth Node From End of List",
    "zh": "删除链表的倒数第N个节点",
    "slug": "remove-nth-node-from-end-of-list",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "160": {
    "n": "160",
    "t": "Intersection of Two Linked Lists",
    "zh": "",
    "slug": "intersection-of-two-linked-lists",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "142": {
    "n": "142",
    "t": "Linked List Cycle II",
    "zh": "环形链表II",
    "slug": "linked-list-cycle-ii",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "146": {
    "n": "146",
    "t": "LRU Cache",
    "zh": "",
    "slug": "lru-cache",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "使用者暫跳"
   },
   "21": {
    "n": "21",
    "t": "Merge Two Sorted Lists",
    "zh": "",
    "slug": "merge-two-sorted-lists",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "143": {
    "n": "143",
    "t": "Reorder List",
    "zh": "",
    "slug": "reorder-list",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "138": {
    "n": "138",
    "t": "Copy List with Random Pointer",
    "zh": "",
    "slug": "copy-list-with-random-pointer",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "2": {
    "n": "2",
    "t": "Add Two Numbers",
    "zh": "",
    "slug": "add-two-numbers",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "141": {
    "n": "141",
    "t": "Linked List Cycle",
    "zh": "",
    "slug": "linked-list-cycle",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "287": {
    "n": "287",
    "t": "Find the Duplicate Number",
    "zh": "",
    "slug": "find-the-duplicate-number",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "23": {
    "n": "23",
    "t": "Merge k Sorted Lists",
    "zh": "",
    "slug": "merge-k-sorted-lists",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "25": {
    "n": "25",
    "t": "Reverse Nodes in k-Group",
    "zh": "",
    "slug": "reverse-nodes-in-k-group",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "144": {
    "n": "144",
    "t": "Binary Tree Preorder Traversal",
    "zh": "",
    "slug": "binary-tree-preorder-traversal",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "94": {
    "n": "94",
    "t": "Binary Tree Inorder Traversal",
    "zh": "",
    "slug": "binary-tree-inorder-traversal",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "145": {
    "n": "145",
    "t": "Binary Tree Postorder Traversal",
    "zh": "",
    "slug": "binary-tree-postorder-traversal",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "102": {
    "n": "102",
    "t": "Binary Tree Level Order Traversal",
    "zh": "二叉树的层序遍历",
    "slug": "binary-tree-level-order-traversal",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "226": {
    "n": "226",
    "t": "Invert Binary Tree",
    "zh": "翻转二叉树",
    "slug": "invert-binary-tree",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "101": {
    "n": "101",
    "t": "Symmetric Tree",
    "zh": "对称二叉树",
    "slug": "symmetric-tree",
    "d": "E",
    "st": "y26",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "104": {
    "n": "104",
    "t": "Maximum Depth of Binary Tree",
    "zh": "二叉树的最大深度",
    "slug": "maximum-depth-of-binary-tree",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "111": {
    "n": "111",
    "t": "Minimum Depth of Binary Tree",
    "zh": "二叉树的最小深度",
    "slug": "minimum-depth-of-binary-tree",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "222": {
    "n": "222",
    "t": "Count Complete Tree Nodes",
    "zh": "完全二叉树的节点个数",
    "slug": "count-complete-tree-nodes",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "110": {
    "n": "110",
    "t": "Balanced Binary Tree",
    "zh": "平衡二叉树",
    "slug": "balanced-binary-tree",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "543": {
    "n": "543",
    "t": "Diameter of Binary Tree",
    "zh": "",
    "slug": "diameter-of-binary-tree",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "257": {
    "n": "257",
    "t": "Binary Tree Paths",
    "zh": "二叉树的所有路径",
    "slug": "binary-tree-paths",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "404": {
    "n": "404",
    "t": "Sum of Left Leaves",
    "zh": "左叶子之和",
    "slug": "sum-of-left-leaves",
    "d": "E",
    "st": "y26",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "513": {
    "n": "513",
    "t": "Find Bottom Left Tree Value",
    "zh": "找树左下角的值",
    "slug": "find-bottom-left-tree-value",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "112": {
    "n": "112",
    "t": "Path Sum",
    "zh": "路径总和",
    "slug": "path-sum",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "106": {
    "n": "106",
    "t": "Construct Binary Tree from Inorder and Postorder Traversal",
    "zh": "从中序与后序遍历序列构造二叉树",
    "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "654": {
    "n": "654",
    "t": "Maximum Binary Tree",
    "zh": "最大二叉树",
    "slug": "maximum-binary-tree",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "617": {
    "n": "617",
    "t": "Merge Two Binary Trees",
    "zh": "合并二叉树",
    "slug": "merge-two-binary-trees",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "700": {
    "n": "700",
    "t": "Search in a Binary Search Tree",
    "zh": "二叉搜索树中的搜索",
    "slug": "search-in-a-binary-search-tree",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "98": {
    "n": "98",
    "t": "Validate Binary Search Tree",
    "zh": "验证二叉搜索树",
    "slug": "validate-binary-search-tree",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "530": {
    "n": "530",
    "t": "Minimum Absolute Difference in BST",
    "zh": "二叉搜索树的最小绝对差",
    "slug": "minimum-absolute-difference-in-bst",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "501": {
    "n": "501",
    "t": "Find Mode in Binary Search Tree",
    "zh": "二叉搜索树中的众数",
    "slug": "find-mode-in-binary-search-tree",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "236": {
    "n": "236",
    "t": "Lowest Common Ancestor of a Binary Tree",
    "zh": "二叉树的最近公共祖先",
    "slug": "lowest-common-ancestor-of-a-binary-tree",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "235": {
    "n": "235",
    "t": "Lowest Common Ancestor of a Binary Search Tree",
    "zh": "二叉搜索树的最近公共祖先",
    "slug": "lowest-common-ancestor-of-a-binary-search-tree",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "701": {
    "n": "701",
    "t": "Insert into a Binary Search Tree",
    "zh": "二叉搜索树中的插入操作",
    "slug": "insert-into-a-binary-search-tree",
    "d": "M",
    "st": "y26",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "450": {
    "n": "450",
    "t": "Delete Node in a BST",
    "zh": "删除二叉搜索树中的节点",
    "slug": "delete-node-in-a-bst",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "669": {
    "n": "669",
    "t": "Trim a Binary Search Tree",
    "zh": "修剪二叉搜索树",
    "slug": "trim-a-binary-search-tree",
    "d": "M",
    "st": "y26",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "108": {
    "n": "108",
    "t": "Convert Sorted Array to Binary Search Tree",
    "zh": "将有序数组转换为二叉搜索树",
    "slug": "convert-sorted-array-to-binary-search-tree",
    "d": "E",
    "st": "y26",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "538": {
    "n": "538",
    "t": "Convert BST to Greater Tree",
    "zh": "把二叉搜索树转换为累加树",
    "slug": "convert-bst-to-greater-tree",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "100": {
    "n": "100",
    "t": "Same Tree",
    "zh": "",
    "slug": "same-tree",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "572": {
    "n": "572",
    "t": "Subtree of Another Tree",
    "zh": "",
    "slug": "subtree-of-another-tree",
    "d": "E",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "199": {
    "n": "199",
    "t": "Binary Tree Right Side View",
    "zh": "",
    "slug": "binary-tree-right-side-view",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "1448": {
    "n": "1448",
    "t": "Count Good Nodes in Binary Tree",
    "zh": "",
    "slug": "count-good-nodes-in-binary-tree",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "230": {
    "n": "230",
    "t": "Kth Smallest Element in a BST",
    "zh": "",
    "slug": "kth-smallest-element-in-a-bst",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     false,
     true
    ],
    "skip": ""
   },
   "105": {
    "n": "105",
    "t": "Construct Binary Tree from Preorder and Inorder Traversal",
    "zh": "",
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     false,
     true
    ],
    "skip": ""
   },
   "124": {
    "n": "124",
    "t": "Binary Tree Maximum Path Sum",
    "zh": "",
    "slug": "binary-tree-maximum-path-sum",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "297": {
    "n": "297",
    "t": "Serialize and Deserialize Binary Tree",
    "zh": "",
    "slug": "serialize-and-deserialize-binary-tree",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "208": {
    "n": "208",
    "t": "Implement Trie (Prefix Tree)",
    "zh": "",
    "slug": "implement-trie-prefix-tree",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "211": {
    "n": "211",
    "t": "Design Add and Search Words Data Structure",
    "zh": "",
    "slug": "design-add-and-search-words-data-structure",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "212": {
    "n": "212",
    "t": "Word Search II",
    "zh": "",
    "slug": "word-search-ii",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "215": {
    "n": "215",
    "t": "Kth Largest Element in an Array",
    "zh": "",
    "slug": "kth-largest-element-in-an-array",
    "d": "M",
    "st": "y26",
    "r": [
     true,
     true,
     false
    ],
    "skip": ""
   },
   "703": {
    "n": "703",
    "t": "Kth Largest Element in a Stream",
    "zh": "",
    "slug": "kth-largest-element-in-a-stream",
    "d": "E",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "1046": {
    "n": "1046",
    "t": "Last Stone Weight",
    "zh": "",
    "slug": "last-stone-weight",
    "d": "E",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "973": {
    "n": "973",
    "t": "K Closest Points to Origin",
    "zh": "",
    "slug": "k-closest-points-to-origin",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "621": {
    "n": "621",
    "t": "Task Scheduler",
    "zh": "",
    "slug": "task-scheduler",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "355": {
    "n": "355",
    "t": "Design Twitter",
    "zh": "",
    "slug": "design-twitter",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "295": {
    "n": "295",
    "t": "Find Median from Data Stream",
    "zh": "",
    "slug": "find-median-from-data-stream",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "77": {
    "n": "77",
    "t": "Combinations",
    "zh": "组合优化",
    "slug": "combinations",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "216": {
    "n": "216",
    "t": "Combination Sum III",
    "zh": "组合总和III",
    "slug": "combination-sum-iii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "17": {
    "n": "17",
    "t": "Letter Combinations of a Phone Number",
    "zh": "电话号码的字母组合",
    "slug": "letter-combinations-of-a-phone-number",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "39": {
    "n": "39",
    "t": "Combination Sum",
    "zh": "组合总和",
    "slug": "combination-sum",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "40": {
    "n": "40",
    "t": "Combination Sum II",
    "zh": "组合总和II",
    "slug": "combination-sum-ii",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "22": {
    "n": "22",
    "t": "Generate Parentheses",
    "zh": "",
    "slug": "generate-parentheses",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "79": {
    "n": "79",
    "t": "Word Search",
    "zh": "",
    "slug": "word-search",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "698": {
    "n": "698",
    "t": "Partition to K Equal Sum Subsets",
    "zh": "",
    "slug": "partition-to-k-equal-sum-subsets",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "131": {
    "n": "131",
    "t": "Palindrome Partitioning",
    "zh": "分割回文串",
    "slug": "palindrome-partitioning",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "93": {
    "n": "93",
    "t": "Restore IP Addresses",
    "zh": "复原IP地址",
    "slug": "restore-ip-addresses",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "78": {
    "n": "78",
    "t": "Subsets",
    "zh": "子集",
    "slug": "subsets",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     false
    ],
    "skip": ""
   },
   "90": {
    "n": "90",
    "t": "Subsets II",
    "zh": "子集II",
    "slug": "subsets-ii",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "491": {
    "n": "491",
    "t": "Non-decreasing Subsequences",
    "zh": "递增子序列",
    "slug": "non-decreasing-subsequences",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "46": {
    "n": "46",
    "t": "Permutations",
    "zh": "全排列",
    "slug": "permutations",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "47": {
    "n": "47",
    "t": "Permutations II",
    "zh": "全排列II",
    "slug": "permutations-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "332": {
    "n": "332",
    "t": "Reconstruct Itinerary",
    "zh": "重新安排行程",
    "slug": "reconstruct-itinerary",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "51": {
    "n": "51",
    "t": "N-Queens",
    "zh": "N皇后",
    "slug": "n-queens",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "37": {
    "n": "37",
    "t": "Sudoku Solver",
    "zh": "解数独",
    "slug": "sudoku-solver",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "200": {
    "n": "200",
    "t": "Number of Islands",
    "zh": "",
    "slug": "number-of-islands",
    "d": "M",
    "st": "grad",
    "r": [
     false,
     true,
     true
    ],
    "skip": ""
   },
   "695": {
    "n": "695",
    "t": "Max Area of Island",
    "zh": "",
    "slug": "max-area-of-island",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "130": {
    "n": "130",
    "t": "Surrounded Regions",
    "zh": "",
    "slug": "surrounded-regions",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "417": {
    "n": "417",
    "t": "Pacific Atlantic Water Flow",
    "zh": "",
    "slug": "pacific-atlantic-water-flow",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "994": {
    "n": "994",
    "t": "Rotting Oranges",
    "zh": "",
    "slug": "rotting-oranges",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "207": {
    "n": "207",
    "t": "Course Schedule",
    "zh": "",
    "slug": "course-schedule",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "210": {
    "n": "210",
    "t": "Course Schedule II",
    "zh": "",
    "slug": "course-schedule-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "547": {
    "n": "547",
    "t": "Number of Provinces",
    "zh": "",
    "slug": "number-of-provinces",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "684": {
    "n": "684",
    "t": "Redundant Connection",
    "zh": "",
    "slug": "redundant-connection",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "127": {
    "n": "127",
    "t": "Word Ladder",
    "zh": "",
    "slug": "word-ladder",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "133": {
    "n": "133",
    "t": "Clone Graph",
    "zh": "",
    "slug": "clone-graph",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "286": {
    "n": "286",
    "t": "Walls and Gates",
    "zh": "",
    "slug": "walls-and-gates",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "323": {
    "n": "323",
    "t": "Number of Connected Components in an Undirected Graph",
    "zh": "",
    "slug": "number-of-connected-components-in-an-undirected-graph",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "261": {
    "n": "261",
    "t": "Graph Valid Tree",
    "zh": "",
    "slug": "graph-valid-tree",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "509": {
    "n": "509",
    "t": "Fibonacci Number",
    "zh": "斐波那契数",
    "slug": "fibonacci-number",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "70": {
    "n": "70",
    "t": "Climbing Stairs",
    "zh": "爬楼梯完全背包版本",
    "slug": "climbing-stairs",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "746": {
    "n": "746",
    "t": "Min Cost Climbing Stairs",
    "zh": "使用最小花费爬楼梯",
    "slug": "min-cost-climbing-stairs",
    "d": "E",
    "st": "grad",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "343": {
    "n": "343",
    "t": "Integer Break",
    "zh": "整数拆分",
    "slug": "integer-break",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "96": {
    "n": "96",
    "t": "Unique Binary Search Trees",
    "zh": "不同的二叉搜索树",
    "slug": "unique-binary-search-trees",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "416": {
    "n": "416",
    "t": "Partition Equal Subset Sum",
    "zh": "分割等和子集",
    "slug": "partition-equal-subset-sum",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "1049": {
    "n": "1049",
    "t": "Last Stone Weight II",
    "zh": "最后一块石头的重量II",
    "slug": "last-stone-weight-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "494": {
    "n": "494",
    "t": "Target Sum",
    "zh": "目标和",
    "slug": "target-sum",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "377": {
    "n": "377",
    "t": "Combination Sum IV",
    "zh": "组合总和Ⅳ",
    "slug": "combination-sum-iv",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "322": {
    "n": "322",
    "t": "Coin Change",
    "zh": "零钱兑换",
    "slug": "coin-change",
    "d": "M",
    "st": "y26",
    "r": [
     true,
     true,
     false
    ],
    "skip": ""
   },
   "279": {
    "n": "279",
    "t": "Perfect Squares",
    "zh": "完全平方数",
    "slug": "perfect-squares",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "139": {
    "n": "139",
    "t": "Word Break",
    "zh": "单词拆分",
    "slug": "word-break",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "198": {
    "n": "198",
    "t": "House Robber",
    "zh": "打家劫舍",
    "slug": "house-robber",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     true
    ],
    "skip": ""
   },
   "213": {
    "n": "213",
    "t": "House Robber II",
    "zh": "打家劫舍II",
    "slug": "house-robber-ii",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "337": {
    "n": "337",
    "t": "House Robber III",
    "zh": "打家劫舍III",
    "slug": "house-robber-iii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "123": {
    "n": "123",
    "t": "Best Time to Buy and Sell Stock III",
    "zh": "买卖股票的最佳时机III",
    "slug": "best-time-to-buy-and-sell-stock-iii",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "188": {
    "n": "188",
    "t": "Best Time to Buy and Sell Stock IV",
    "zh": "买卖股票的最佳时机IV",
    "slug": "best-time-to-buy-and-sell-stock-iv",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "309": {
    "n": "309",
    "t": "Best Time to Buy and Sell Stock with Cooldown",
    "zh": "最佳买卖股票时机含冷冻期",
    "slug": "best-time-to-buy-and-sell-stock-with-cooldown",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "714": {
    "n": "714",
    "t": "Best Time to Buy and Sell Stock with Transaction Fee",
    "zh": "买卖股票的最佳时机含手续费（动态规划）",
    "slug": "best-time-to-buy-and-sell-stock-with-transaction-fee",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "300": {
    "n": "300",
    "t": "Longest Increasing Subsequence",
    "zh": "最长上升子序列",
    "slug": "longest-increasing-subsequence",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "674": {
    "n": "674",
    "t": "Longest Continuous Increasing Subsequence",
    "zh": "最长连续递增序列",
    "slug": "longest-continuous-increasing-subsequence",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "392": {
    "n": "392",
    "t": "Is Subsequence",
    "zh": "判断子序列",
    "slug": "is-subsequence",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "647": {
    "n": "647",
    "t": "Palindromic Substrings",
    "zh": "回文子串",
    "slug": "palindromic-substrings",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "5": {
    "n": "5",
    "t": "Longest Palindromic Substring",
    "zh": "",
    "slug": "longest-palindromic-substring",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "91": {
    "n": "91",
    "t": "Decode Ways",
    "zh": "",
    "slug": "decode-ways",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "152": {
    "n": "152",
    "t": "Maximum Product Subarray",
    "zh": "",
    "slug": "maximum-product-subarray",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "452": {
    "n": "452",
    "t": "Minimum Number of Arrows to Burst Balloons",
    "zh": "用最少数量的箭引爆气球",
    "slug": "minimum-number-of-arrows-to-burst-balloons",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "435": {
    "n": "435",
    "t": "Non-overlapping Intervals",
    "zh": "无重叠区间",
    "slug": "non-overlapping-intervals",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "56": {
    "n": "56",
    "t": "Merge Intervals",
    "zh": "合并区间",
    "slug": "merge-intervals",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "57": {
    "n": "57",
    "t": "Insert Interval",
    "zh": "",
    "slug": "insert-interval",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "252": {
    "n": "252",
    "t": "Meeting Rooms",
    "zh": "",
    "slug": "meeting-rooms",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "253": {
    "n": "253",
    "t": "Meeting Rooms II",
    "zh": "",
    "slug": "meeting-rooms-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1851": {
    "n": "1851",
    "t": "Minimum Interval to Include Each Query",
    "zh": "",
    "slug": "minimum-interval-to-include-each-query",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "455": {
    "n": "455",
    "t": "Assign Cookies",
    "zh": "分发饼干",
    "slug": "assign-cookies",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "376": {
    "n": "376",
    "t": "Wiggle Subsequence",
    "zh": "摆动序列",
    "slug": "wiggle-subsequence",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "53": {
    "n": "53",
    "t": "Maximum Subarray",
    "zh": "最大子序和（动态规划）",
    "slug": "maximum-subarray",
    "d": "M",
    "st": "y26",
    "r": [
     true,
     true,
     false
    ],
    "skip": ""
   },
   "122": {
    "n": "122",
    "t": "Best Time to Buy and Sell Stock II",
    "zh": "买卖股票的最佳时机II（动态规划）",
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "55": {
    "n": "55",
    "t": "Jump Game",
    "zh": "跳跃游戏",
    "slug": "jump-game",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "45": {
    "n": "45",
    "t": "Jump Game II",
    "zh": "跳跃游戏II",
    "slug": "jump-game-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1005": {
    "n": "1005",
    "t": "Maximize Sum Of Array After K Negations",
    "zh": "K次取反后最大化的数组和",
    "slug": "maximize-sum-of-array-after-k-negations",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "134": {
    "n": "134",
    "t": "Gas Station",
    "zh": "加油站",
    "slug": "gas-station",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "135": {
    "n": "135",
    "t": "Candy",
    "zh": "分发糖果",
    "slug": "candy",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "860": {
    "n": "860",
    "t": "Lemonade Change",
    "zh": "柠檬水找零",
    "slug": "lemonade-change",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "406": {
    "n": "406",
    "t": "Queue Reconstruction by Height",
    "zh": "根据身高重建队列",
    "slug": "queue-reconstruction-by-height",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "763": {
    "n": "763",
    "t": "Partition Labels",
    "zh": "划分字母区间",
    "slug": "partition-labels",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "738": {
    "n": "738",
    "t": "Monotone Increasing Digits",
    "zh": "单调递增的数字",
    "slug": "monotone-increasing-digits",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "968": {
    "n": "968",
    "t": "Binary Tree Cameras",
    "zh": "监控二叉树",
    "slug": "binary-tree-cameras",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "846": {
    "n": "846",
    "t": "Hand of Straights",
    "zh": "",
    "slug": "hand-of-straights",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1899": {
    "n": "1899",
    "t": "Merge Triplets to Form Target Triplet",
    "zh": "",
    "slug": "merge-triplets-to-form-target-triplet",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "678": {
    "n": "678",
    "t": "Valid Parenthesis String",
    "zh": "",
    "slug": "valid-parenthesis-string",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "743": {
    "n": "743",
    "t": "Network Delay Time",
    "zh": "",
    "slug": "network-delay-time",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "787": {
    "n": "787",
    "t": "Cheapest Flights Within K Stops",
    "zh": "",
    "slug": "cheapest-flights-within-k-stops",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1584": {
    "n": "1584",
    "t": "Min Cost to Connect All Points",
    "zh": "",
    "slug": "min-cost-to-connect-all-points",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "778": {
    "n": "778",
    "t": "Swim in Rising Water",
    "zh": "",
    "slug": "swim-in-rising-water",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "269": {
    "n": "269",
    "t": "Alien Dictionary",
    "zh": "",
    "slug": "alien-dictionary",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "62": {
    "n": "62",
    "t": "Unique Paths",
    "zh": "不同路径",
    "slug": "unique-paths",
    "d": "M",
    "st": "grad",
    "r": [
     true,
     true,
     false
    ],
    "skip": ""
   },
   "63": {
    "n": "63",
    "t": "Unique Paths II",
    "zh": "不同路径II",
    "slug": "unique-paths-ii",
    "d": "M",
    "st": "y26",
    "r": [
     false,
     true,
     false
    ],
    "skip": ""
   },
   "474": {
    "n": "474",
    "t": "Ones and Zeroes",
    "zh": "一和零",
    "slug": "ones-and-zeroes",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "518": {
    "n": "518",
    "t": "Coin Change II",
    "zh": "零钱兑换II",
    "slug": "coin-change-ii",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1143": {
    "n": "1143",
    "t": "Longest Common Subsequence",
    "zh": "最长公共子序列",
    "slug": "longest-common-subsequence",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "1035": {
    "n": "1035",
    "t": "Uncrossed Lines",
    "zh": "不相交的线",
    "slug": "uncrossed-lines",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "718": {
    "n": "718",
    "t": "Maximum Length of Repeated Subarray",
    "zh": "最长重复子数组",
    "slug": "maximum-length-of-repeated-subarray",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "115": {
    "n": "115",
    "t": "Distinct Subsequences",
    "zh": "不同的子序列",
    "slug": "distinct-subsequences",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "583": {
    "n": "583",
    "t": "Delete Operation for Two Strings",
    "zh": "两个字符串的删除操作",
    "slug": "delete-operation-for-two-strings",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "72": {
    "n": "72",
    "t": "Edit Distance",
    "zh": "编辑距离",
    "slug": "edit-distance",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "516": {
    "n": "516",
    "t": "Longest Palindromic Subsequence",
    "zh": "最长回文子序列",
    "slug": "longest-palindromic-subsequence",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "97": {
    "n": "97",
    "t": "Interleaving String",
    "zh": "",
    "slug": "interleaving-string",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "329": {
    "n": "329",
    "t": "Longest Increasing Path in a Matrix",
    "zh": "",
    "slug": "longest-increasing-path-in-a-matrix",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "312": {
    "n": "312",
    "t": "Burst Balloons",
    "zh": "",
    "slug": "burst-balloons",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "10": {
    "n": "10",
    "t": "Regular Expression Matching",
    "zh": "",
    "slug": "regular-expression-matching",
    "d": "H",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": "Hard"
   },
   "136": {
    "n": "136",
    "t": "Single Number",
    "zh": "",
    "slug": "single-number",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "191": {
    "n": "191",
    "t": "Number of 1 Bits",
    "zh": "",
    "slug": "number-of-1-bits",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "338": {
    "n": "338",
    "t": "Counting Bits",
    "zh": "",
    "slug": "counting-bits",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "190": {
    "n": "190",
    "t": "Reverse Bits",
    "zh": "",
    "slug": "reverse-bits",
    "d": "E",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "268": {
    "n": "268",
    "t": "Missing Number",
    "zh": "",
    "slug": "missing-number",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "371": {
    "n": "371",
    "t": "Sum of Two Integers",
    "zh": "",
    "slug": "sum-of-two-integers",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "7": {
    "n": "7",
    "t": "Reverse Integer",
    "zh": "",
    "slug": "reverse-integer",
    "d": "M",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "48": {
    "n": "48",
    "t": "Rotate Image",
    "zh": "",
    "slug": "rotate-image",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "54": {
    "n": "54",
    "t": "Spiral Matrix",
    "zh": "",
    "slug": "spiral-matrix",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "73": {
    "n": "73",
    "t": "Set Matrix Zeroes",
    "zh": "",
    "slug": "set-matrix-zeroes",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "66": {
    "n": "66",
    "t": "Plus One",
    "zh": "",
    "slug": "plus-one",
    "d": "E",
    "st": "y19",
    "r": [
     true,
     false,
     false
    ],
    "skip": ""
   },
   "50": {
    "n": "50",
    "t": "Pow(x, n)",
    "zh": "",
    "slug": "powx-n",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "43": {
    "n": "43",
    "t": "Multiply Strings",
    "zh": "",
    "slug": "multiply-strings",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   },
   "2013": {
    "n": "2013",
    "t": "Detect Squares",
    "zh": "",
    "slug": "detect-squares",
    "d": "M",
    "st": "none",
    "r": [
     false,
     false,
     false
    ],
    "skip": ""
   }
  }
 },
 "stamp": "2026-12-27"
};
