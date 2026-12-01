---
permalink: /
title: ""
excerpt: "About me"
author_profile: true
redirect_from:
- /about/
- /about.html
---

I am an Assistant Professor in the [<font color="#0081ff">Department of Computer Science and Engineering</font>](https://engineering.ucsc.edu/departments/computer-science-and-engineering/) at the [<font color="#0081ff">University of California, Santa Cruz</font>](https://www.ucsc.edu/). I am a recipient of the **NSF CAREER Award**. Prior to joining UCSC, I received my Ph.D. in Computer Science from North Carolina State University (NCSU), advised by [<font color="#0081ff">Prof. Xipeng Shen</font>](https://pictureresearch.github.io/picture_website/xshen5/index.htm) and [<font color="#0081ff">Prof. Yan Solihin</font>](https://sites.google.com/view/arpers). I received my M.S. in Computer Science from Tsinghua University, advised by [<font color="#0081ff">Prof. Wei Xue</font>](https://www.cs.tsinghua.edu.cn/csen/info/1154/3947.htm), and my B.S. in Software Engineering from Jilin University. From the summer of 2021 to December 2022, I worked as a research intern at [<font color="#0081ff">SystemResearch@Google</font>](https://techsysinfra.google/research/), where I was advised by [<font color="#0081ff">Prof. David E. Culler</font>](http://people.eecs.berkeley.edu/~culler/).

My research focuses on **computer architectures and systems for efficient and secure AI and data center infrastructure**. My group works on two main directions:

- **GPU memory architectures and ML system co-design:** improving memory management, data movement, and resource sharing for efficient AI workloads.
- **CXL memory architectures and systems:** enabling scalable and secure memory disaggregation through architectural and system support for caching, data management, and confidential computing.

**I am always looking for self-motivated Ph.D. students interested in these areas. Feel free to contact me at yxu314@ucsc.edu if you are interested in working with me!**

<!-- [<font color="#0081ff">CV</font>](http://yuanchaoxu6.github.io/files/CV_Yuanchao_Xu.pdf) -->

News
=====

<div markdown="1" style="width: 100%; height: 550px; overflow-y: scroll; margin: 0; padding: 0; line-height: 1.1;">

* Our research on CXL memory is accepted by [<font color="#0081ff">HPCA 2027</font>](https://conf.researchr.org/home/hpca-2027). Thanks to all collaborators!
* Our research on GPU ML serverless is accepted by [<font color="#0081ff">ATC 2026</font>](https://atc.sigops.org/2026/). Thanks to all collaborators!
* Three papers are accepted by [<font color="#0081ff">MICRO 2026</font>](https://www.microarch.org/micro59/). Congratulations to Yuxin and Gangqi, and thanks to all collaborators!
  * **Decoupled-DSM**: multi-host CXL memory security.
  * **HYDRA**: CXL tiered-memory caching.
  * **ShareMMU**: secure address translation for SoCs.
* Three papers are accepted by [<font color="#0081ff">ISCA 2026</font>](https://iscaconf.org/isca2026/). Congratulations to Xiangyue, and thanks to all collaborators!
  * **CDFD**: NVLink-based multi-GPU memory management.
  * **LIBRA**: multi-GPU page prefetching.
  * **FEnc2**: efficient private inference.
* Honored to receive the prestigious **NSF CAREER Award**! Grateful to the **NSF** for their support!
* Two papers are accepted by [<font color="#0081ff">ASPLOS 2026</font>](https://www.asplos-conference.org/asplos2026/). Congratulations to Gangqi, and thanks to all collaborators!
  * **PIPM**: page migration for multi-host CXL memory.
  * **Fanmem**: failure-atomic transactions for CXL memory.
* Two papers are accepted by [<font color="#0081ff">MICRO 2025</font>](https://microarch.org/micro58/). Congratulations to Chuanhan, Qizhong, Xiangyue, and thanks to all collaborators!
  * **AIORE**: efficient security support for CXL memory.
  * **GPU Cache Eviction Hints**: security and performance implications.
* Our research about ML inference on serverless computing is accepted by [<font color="#0081ff">HPDC 2025</font>](https://hpdc.sci.utah.edu/2025/).
* Our research about ML inference on serverless computing is accepted by [<font color="#0081ff">SIGMETRICS 2025</font>](https://www.sigmetrics.org/sigmetrics2025/).
* Our research about disaggregated-memory key-value stores is accepted by [<font color="#0081ff">VLDB 2025</font>](https://vldb.org/2025/).
* Our research about system-on-chip security is accepted by [<font color="#0081ff">DATE 2025</font>](https://www.date-conference.com/).
* Serving as the program committee for [<font color="#0081ff">ISCA 2025</font>](https://iscaconf.org/isca2025/).
* Our research about ML inference on serverless computing is accepted by [<font color="#0081ff">HPDC 2024</font>](https://www.hpdc.org/2024/).
* Our research about system-on-chip security has been awarded by NSF. Thank you for your support, NSF!
* Serving as the program committee for [<font color="#0081ff">MICRO 2024</font>](https://microarch.org/micro57/).
* Received the 2024 [<font color="#0081ff">Outstanding Dissertation Award</font>](https://www.csc.ncsu.edu/academics/graduate/graduate_awards.php) from NCSU for my Ph.D. thesis on "Data-Centric Architecture Support for Security".
* Serving as the program committee for [<font color="#0081ff">ASPLOS 2025</font>](https://www.asplos-conference.org/asplos-2025-call-for-papers/).
* Our research about trusted execution environments is accepted by [<font color="#0081ff">HPCA 2024</font>](https://hpca-conf.org/2024/).
* Serving as the Registration Chair for [<font color="#0081ff">ISCA 2023</font>](https://iscaconf.org/isca2023/). Please consider attending!

</div>

<br>

Recent Selected Publications [<font color="#0081ff">(full list)</font>](https://yuanchaoxu6.github.io/publications/)
======

The names of the students in my lab are <ins>underlined</ins>.

- **[HPCA 2027]** **<font color="#0081ff">Axon: Fast Distributed Transactions on Disaggregated Memory via Near-Memory Concurrency Control</font>**  
  Cheng Chen, Chencheng Ye, **Yuanchao Xu**, Xipeng Shen, Xiaofei Liao, Hai Jin, Wenbin Jiang, Yan Solihin  
  The 33rd IEEE International Symposium on High-Performance Computer Architecture (**HPCA**), 2027.  
  to appear

- **[ATC 2026]** **<font color="#0081ff">HybridFaaS: Efficient GPU Serverless via Hybrid Autoscaling</font>**  
  Hao Ming, Chencheng Ye, Xiaofei Liao, Hai Jin, Qiang-Sheng Hua, **Yuanchao Xu**  
  The ACM SIGOPS Annual Technical Conference (**ATC**), 2026.  
  to appear

- **[MICRO 2026]** **<font color="#0081ff">Decoupled-DSM: A Scalable Secure Trusted Execution Environment for Multi-Host CXL Disaggregated Shared Memory</font>**  
  <ins>Yuxin Yang</ins>, **Yuanchao Xu**  
  The 59th IEEE/ACM International Symposium on Microarchitecture (**MICRO**), 2026.  
  to appear

- **[MICRO 2026]** **<font color="#0081ff">HYDRA: Hybrid DRAM Caching for Dynamic Complementary Multi-to-One Page Mapping in CXL Tiered Memory</font>**  
  <ins>Gangqi Huang</ins>, Heiner Litz, **Yuanchao Xu**  
  The 59th IEEE/ACM International Symposium on Microarchitecture (**MICRO**), 2026.  
  to appear

- **[MICRO 2026]** **<font color="#0081ff">ShareMMU: Supporting Secure Address Translation Sharing among Untrusted Accelerators</font>**  
  Faiz Alam, Mohamed Tarek Ibn Ziad, **Yuanchao Xu**, Abdulrahman Mahmoud, Aamer Jaleel, Greg Byrd  
  The 59th IEEE/ACM International Symposium on Microarchitecture (**MICRO**), 2026.  
  to appear

- **[ISCA 2026]** **<font color="#0081ff">Coarse-Grained Duplication First, Fine-Grained Deduplication Later: Duplication-Centric Multi-GPU Memory Management</font>**  
  <ins>Xiangyue Huang</ins>, Yanan Guo, **Yuanchao Xu**  
  The 53rd International Symposium on Computer Architecture (**ISCA**), 2026.  
  [<font color="#0081ff">[Paper]</font>](https://ieeexplore.ieee.org/document/11617834/)

- **[ISCA 2026]** **<font color="#0081ff">LIBRA: A High-Accuracy, Cost-Aware, and Coordinated Multi-GPU Page Prefetcher</font>**  
  <ins>Xiangyue Huang</ins>, Yanan Guo, **Yuanchao Xu**  
  The 53rd International Symposium on Computer Architecture (**ISCA**), 2026.  
  [<font color="#0081ff">[Paper]</font>](https://ieeexplore.ieee.org/document/11617524/)

- **[ISCA 2026]** **<font color="#0081ff">FEnc2: Unifying Data Packing for Efficient Private Inference via Convolution and Architecture-Aware Fragment Encoding</font>**  
  Ran Ran, Zhaoting Gong, Nuo Xu, **Yuanchao Xu**, Fan Yao, Wujie Wen  
  The 53rd International Symposium on Computer Architecture (**ISCA**), 2026.  
  [<font color="#0081ff">[Paper]</font>](https://ieeexplore.ieee.org/document/11617697/)

- **[ASPLOS 2026]** **<font color="#0081ff">PIPM: Partial and Incremental Page Migration for Multi-host CXL Disaggregated Shared Memory</font>**  
  <ins>Gangqi Huang</ins>, Heiner Litz, **Yuanchao Xu**  
  The 31st ACM International Conference on Architecture Support for Programming Languages and Operating Systems (**ASPLOS**), 2026. Acceptance rate: 89/840=10.60%  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3779212.3790203)

- **[ASPLOS 2026]** **<font color="#0081ff">CPU-Oblivious Offloading of Failure-Atomic Transactions for Disaggregated Memory</font>**  
  Cheng Chen, Chencheng Ye, **Yuanchao Xu**, Xipeng Shen, Xiaofei Liao, Hai Jin, Wenbin Jiang, Yan Solihin  
  The 31st ACM International Conference on Architecture Support for Programming Languages and Operating Systems (**ASPLOS**), 2026.  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3779212.3790146)

- **[MICRO 2025]** **<font color="#0081ff">Efficient Security Support for CXL Memory through Adaptive Incremental Offloaded (Re-)Encryption</font>**  
  <ins>Chuanhan Li</ins>, Jishen Zhao, **Yuanchao Xu**  
  The 58th International Symposium on Microarchitecture (**MICRO**), 2025. Acceptance rate: 124/597=20.77%  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3725843.3756119)

- **[MICRO 2025]** **<font color="#0081ff">Security and Performance Implications of GPU Cache Eviction Priority Hints</font>**  
  <ins>Qizhong Wang</ins>, <ins>Xiangyue Huang</ins>, Yanan Guo, **Yuanchao Xu**  
  The 58th International Symposium on Microarchitecture (**MICRO**), 2025. Acceptance rate: 124/597=20.77%  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3725843.3756116)

- **[HPDC 2025]** **<font color="#0081ff">FluidFaaS: A Dynamic Pipelined Solution for Serverless Computing with Strong Isolation-based GPU Sharing</font>**  
  Xinning Hui, **Yuanchao Xu**, and Xipeng Shen  
  The 34th International Symposium on High-Performance Parallel and Distributed Computing (**HPDC**), 2025.  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3731545.3731580)

- **[SIGMETRICS 2025]** **<font color="#0081ff">Exploring Function Granularity for Serverless Machine Learning Application with GPU Sharing</font>**  
  Xinning Hui, **Yuanchao Xu**, and Xipeng Shen  
  The 2025 ACM on Measurement and Analysis of Computing Systems (**SIGMETRICS**), 2025. Acceptance rate: 18.18%  
  [<font color="#0081ff">[Paper]</font>](https://dl.acm.org/doi/10.1145/3711699)