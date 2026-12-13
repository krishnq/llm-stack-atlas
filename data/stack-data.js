// LLM Stack Atlas — Structured Dataset (Layers, Repos, Resources, Roadmap)
window.LLM_STACK_DATA = {
  layers: [
    {
      id: "L10",
      num: 10,
      name: "Model Architecture & Python Application",
      short: "Tokenizers, Transformer blocks, loss functions, and training/chat loops in Python.",
      isSchedulerLayer: false,
      trainingNote: "Defines forward pass, loss (cross-entropy), optimizer step (AdamW), LR schedule, and data loader.",
      inferenceNote: "Tokenizes prompt text into token IDs, runs autoregressive sampling (top-p, temperature), and detokenizes.",
      memoryRole: "Streams tokenized batches from disk/NVMe into CPU RAM (DataLoader workers, pinned memory buffers) before handoff to the GPU.",
      nvidia: {
        status: "open",
        label: "Open (Python)",
        summary: "Hardware-agnostic Python definitions (PyTorch nn.Module, Hugging Face Transformers, Megatron models)."
      },
      amd: {
        status: "open",
        label: "Open (Python)",
        summary: "Identical Python code runs on AMD ROCm via PyTorch's HIP backend (torch.cuda APIs map transparently to ROCm)."
      },
      concepts: ["BPE Tokenization", "RoPE", "Grouped-Query Attention (GQA)", "SwiGLU", "Mixture of Experts (MoE)", "KV Cache API"],
      traceText: "Python calls model(input_ids): text is tokenized on CPU into integer tensors and handed to the serving/training orchestrator.",
      traceReturnText: "Output logits are sampled into the next token ID, detokenized to UTF-8 text, and streamed back to the user (or loss.backward() finishes an optimizer step).",
      repos: [
        { name: "huggingface/transformers", url: "https://github.com/huggingface/transformers", vendor: "cross", status: "open", desc: "Canonical open-source model definitions for Llama, Qwen, Mistral, DeepSeek, and more." },
        { name: "huggingface/tokenizers", url: "https://github.com/huggingface/tokenizers", vendor: "cross", status: "open", desc: "High-speed Rust tokenizers with Python bindings." },
        { name: "karpathy/llm.c", url: "https://github.com/karpathy/llm.c", vendor: "nvidia", status: "open", desc: "Minimalist, readable LLM training directly in C/CUDA without framework bloat." },
        { name: "karpathy/minbpe", url: "https://github.com/karpathy/minbpe", vendor: "cross", status: "open", desc: "Clean, minimal Byte Pair Encoding (BPE) tokenizer implementation." }
      ]
    },
    {
      id: "L9",
      num: 9,
      name: "Distributed Training & Inference Orchestrators",
      short: "Request scheduling, KV-cache paging, and 3D parallelism (TP, PP, DP, EP) across GPUs.",
      isSchedulerLayer: true,
      trainingNote: "Splits weights, gradients, and optimizer states across GPUs (FSDP, ZeRO-1/2/3, Tensor/Pipeline/Context/Expert Parallelism).",
      inferenceNote: "Runs continuous batching, PagedAttention KV-cache block tables, prefix caching (RadixAttention), and prefill/decode disaggregation.",
      memoryRole: "SCHEDULER #1 (Application-Level): Decides which requests run together, allocates fixed-size KV-cache blocks (like OS virtual memory), and swaps/preempts KV blocks between GPU HBM and CPU RAM when memory fills up.",
      nvidia: {
        status: "open",
        label: "Open Source",
        summary: "Megatron-LM (training), TensorRT-LLM (inference), vLLM, SGLang, PyTorch FSDP2."
      },
      amd: {
        status: "open",
        label: "Open Source",
        summary: "ROCm/vllm, SGLang (ROCm backend), ROCm/Megatron-LM, DeepSpeed, PyTorch FSDP2."
      },
      concepts: ["Continuous Batching", "PagedAttention", "RadixAttention", "FSDP / ZeRO", "Tensor Parallelism", "Pipeline Parallelism", "Prefill vs Decode"],
      traceText: "Orchestrator schedules the request into a batch, allocates KV-cache pages (inference) or shards parameters across GPUs (training).",
      traceReturnText: "Orchestrator appends new KV blocks, frees finished sequences (or offloads cold KV blocks via LMCache), and schedules the next decode step.",
      repos: [
        { name: "vllm-project/vllm", url: "https://github.com/vllm-project/vllm", vendor: "cross", status: "open", desc: "High-throughput LLM serving engine with PagedAttention and continuous batching." },
        { name: "sgl-project/sglang", url: "https://github.com/sgl-project/sglang", vendor: "cross", status: "open", desc: "Fast serving runtime with RadixAttention prefix caching and structured generation." },
        { name: "LMCache/LMCache", url: "https://github.com/LMCache/LMCache", vendor: "cross", status: "open", desc: "Persistent KV-cache tiering & offloading across GPU VRAM, CPU RAM, and NVMe/SSD." },
        { name: "ai-dynamo/dynamo", url: "https://github.com/ai-dynamo/dynamo", vendor: "nvidia", status: "open", desc: "NVIDIA Dynamo: datacenter-scale disaggregated prefill/decode serving and KV routing." },
        { name: "pytorch/torchtitan", url: "https://github.com/pytorch/torchtitan", vendor: "cross", status: "open", desc: "PyTorch-native 4D parallel distributed LLM training platform (FSDP2/TP/PP/CP)." },
        { name: "huggingface/picotron", url: "https://github.com/huggingface/picotron", vendor: "cross", status: "open", desc: "Minimal, readable 4D-parallelism distributed trainer for learning cluster scaling." },
        { name: "GeeeekExplorer/nano-vllm", url: "https://github.com/GeeeekExplorer/nano-vllm", vendor: "cross", status: "open", desc: "Lightweight ~1,200-line educational vLLM re-implementation with Triton KV kernels." },
        { name: "microsoft/onnxruntime", url: "https://github.com/microsoft/onnxruntime", vendor: "cross", status: "open", desc: "Cross-platform inference engine with execution providers for CUDA, TensorRT, ROCm, DirectML, and WebGPU." },
        { name: "mlc-ai/mlc-llm", url: "https://github.com/mlc-ai/mlc-llm", vendor: "cross", status: "open", desc: "Universal LLM deployment engine compiling models via TVM to CUDA, ROCm, Vulkan, Metal, and WebGPU." },
        { name: "ml-explore/mlx-lm", url: "https://github.com/ml-explore/mlx-lm", vendor: "cross", status: "open", desc: "Apple Silicon LLM inference and fine-tuning toolkit built on MLX unified memory." },
        { name: "NVIDIA/Megatron-LM", url: "https://github.com/NVIDIA/Megatron-LM", vendor: "nvidia", status: "open", desc: "NVIDIA's large-scale distributed Transformer training framework (TP/PP/CP/EP)." },
        { name: "NVIDIA/TensorRT-LLM", url: "https://github.com/NVIDIA/TensorRT-LLM", vendor: "nvidia", status: "open", desc: "NVIDIA's optimized LLM inference engine with FP8/FP4, in-flight batching, and TensorRT." },
        { name: "deepspeedai/DeepSpeed", url: "https://github.com/deepspeedai/DeepSpeed", vendor: "cross", status: "open", desc: "ZeRO memory optimization, CPU/NVMe offloading, and distributed training." },
        { name: "ROCm/vllm", url: "https://github.com/ROCm/vllm", vendor: "amd", status: "open", desc: "AMD ROCm-tuned integration of vLLM for Instinct MI300X/MI325X GPUs." }
      ]
    },
    {
      id: "L8",
      num: 8,
      name: "Deep Learning Framework & Autograd Engine",
      short: "Python-to-C++ tensor dispatcher, dynamic autograd tape, and operator registration.",
      isSchedulerLayer: false,
      trainingNote: "Builds the reverse-mode automatic differentiation graph (Autograd) and dispatches backward kernels to compute gradients.",
      inferenceNote: "Runs under torch.inference_mode() to skip autograd metadata and dispatch straight to C++ ATen kernels.",
      memoryRole: "Manages tensor metadata (shape, stride, dtype, storage pointer) so views/transposes are zero-copy without moving GPU memory.",
      nvidia: {
        status: "open",
        label: "Open Source",
        summary: "PyTorch (ATen / c10 / CUDA), JAX, Burn (Rust + CubeCL), Candle (Rust), tinygrad. Dispatches ops to cuBLAS, cuDNN, or custom CUDA kernels."
      },
      amd: {
        status: "open",
        label: "Open Source",
        summary: "PyTorch (ROCm), JAX (ROCm), Burn (Rust + CubeCL ROCm/WGPU), tinygrad. Dispatches ops to hipBLASLt, MIOpen, or AITER kernels."
      },
      concepts: ["ATen Tensor Library", "PyTorch Dispatcher", "Autograd Engine", "Rust DL Backends (Burn/Candle)", "Strided Memory Views", "Eager vs Graph Mode"],
      traceText: "The framework's dispatcher inspects tensor dtype/device and routes each matmul, norm, or softmax to either a compiler or a math library.",
      traceReturnText: "The framework wraps the output GPU storage pointer in a Tensor object and returns control to Python/Rust (releasing temporary autograd nodes).",
      repos: [
        { name: "pytorch/pytorch", url: "https://github.com/pytorch/pytorch", vendor: "cross", status: "open", desc: "Core tensor engine (ATen), autograd, dispatcher, and torch.compile." },
        { name: "tracel-ai/burn", url: "https://github.com/tracel-ai/burn", vendor: "cross", status: "open", desc: "Rust deep learning framework with dynamic graphs, automatic kernel fusion, and CubeCL GPU backends." },
        { name: "huggingface/candle", url: "https://github.com/huggingface/candle", vendor: "cross", status: "open", desc: "Minimalist Rust ML framework for lightweight, serverless LLM execution on CUDA, Metal, and CPU." },
        { name: "ml-explore/mlx", url: "https://github.com/ml-explore/mlx", vendor: "cross", status: "open", desc: "Apple's array & ML framework built for Apple Silicon unified memory (lazy evaluation, Metal kernels)." },
        { name: "onnx/onnx", url: "https://github.com/onnx/onnx", vendor: "cross", status: "open", desc: "Open Neural Network Exchange: standard graph interchange format between PyTorch, JAX, Burn, and runtimes." },
        { name: "jax-ml/jax", url: "https://github.com/jax-ml/jax", vendor: "cross", status: "open", desc: "Composable function transformations (jit, grad, vmap, pmap) lowered to XLA." },
        { name: "tinygrad/tinygrad", url: "https://github.com/tinygrad/tinygrad", vendor: "cross", status: "open", desc: "Minimalist end-to-end framework — great for reading how a full stack works in <10k LOC." }
      ]
    },
    {
      id: "L7",
      num: 7,
      name: "Graph Compilers & Kernel DSLs",
      short: "Captures Python graphs, fuses memory-bound ops, and generates GPU kernels automatically.",
      isSchedulerLayer: false,
      trainingNote: "AOTAutograd captures both forward and backward graphs, applying activation checkpointing and fusing elementwise/norm ops.",
      inferenceNote: "Fuses RMSNorm + residual + RoPE + quantization into single kernels to slash HBM round-trips.",
      memoryRole: "Eliminates intermediate tensor allocations in HBM by keeping intermediate values in fast on-chip SRAM/registers across fused ops.",
      nvidia: {
        status: "open",
        label: "Open Source",
        summary: "OpenAI Triton (PTX backend), CubeCL (Rust → CUDA), TorchDynamo + TorchInductor, OpenXLA, IREE, NVIDIA TransformerEngine (FP8), CuTe DSL."
      },
      amd: {
        status: "open",
        label: "Open Source",
        summary: "Triton & ROCm/triton (AMDGPU LLVM backend), CubeCL (Rust → ROCm/HIP/Vulkan), TorchInductor, OpenXLA (ROCm), IREE, TileLang."
      },
      concepts: ["Operator Fusion", "Triton Block-Level DSL", "CubeCL (Rust GPU Kernels)", "TorchDynamo & TorchInductor", "MLIR / IREE", "Roofline / Arithmetic Intensity"],
      traceText: "torch.compile / Triton / CubeCL fuses multiple ops (e.g., LayerNorm + GeLU) into a single compiled GPU kernel to avoid extra HBM reads/writes.",
      traceReturnText: "Fused kernel epilogues write final activations directly to HBM, avoiding intermediate tensor materialization.",
      repos: [
        { name: "triton-lang/triton", url: "https://github.com/triton-lang/triton", vendor: "cross", status: "open", desc: "Python-like GPU kernel language & compiler generating PTX (NVIDIA) and AMDGPU ISA (AMD)." },
        { name: "ROCm/triton", url: "https://github.com/ROCm/triton", vendor: "amd", status: "open", desc: "AMD's ROCm-focused Triton fork with cutting-edge CDNA matrix core optimizations." },
        { name: "tracel-ai/cubecl", url: "https://github.com/tracel-ai/cubecl", vendor: "cross", status: "open", desc: "Rust multi-platform GPU compute language & JIT compiler targeting CUDA, ROCm/HIP, Vulkan, WGPU, and Metal." },
        { name: "iree-org/iree", url: "https://github.com/iree-org/iree", vendor: "cross", status: "open", desc: "MLIR-based end-to-end ML compiler and runtime targeting NVIDIA, AMD, CPU, and edge hardware." },
        { name: "apache/tvm", url: "https://github.com/apache/tvm", vendor: "cross", status: "open", desc: "Open-source ML compiler stack optimizing tensor graphs for CUDA, ROCm, Vulkan, Metal, and WebGPU." },
        { name: "modular/modular", url: "https://github.com/modular/modular", vendor: "cross", status: "open", desc: "Mojo GPU programming language & MAX AI engine targeting NVIDIA and AMD GPUs." },
        { name: "NVIDIA/TransformerEngine", url: "https://github.com/NVIDIA/TransformerEngine", vendor: "nvidia", status: "open", desc: "FP8 / FP4 mixed-precision Transformer layers and fused kernels for Hopper/Blackwell." },
        { name: "openxla/xla", url: "https://github.com/openxla/xla", vendor: "cross", status: "open", desc: "Domain-specific compiler for linear algebra used by JAX and PyTorch/XLA." },
        { name: "tile-ai/tilelang", url: "https://github.com/tile-ai/tilelang", vendor: "cross", status: "open", desc: "Tile-level DSL for writing high-performance AI kernels across NVIDIA and AMD." }
      ]
    },
    {
      id: "L6",
      num: 6,
      name: "Memory Allocators, Streams & Async Schedulers",
      short: "The 'middle' layer that moves data between CPU RAM & GPU HBM and overlaps compute with transfers.",
      isSchedulerLayer: true,
      trainingNote: "Overlaps AllReduce gradient sync on a communication stream while the compute stream runs backward pass; manages activation offloading.",
      inferenceNote: "Replays captured CUDA/HIP Graphs to remove Python CPU launch overhead during low-latency token decoding.",
      memoryRole: "SCHEDULER #2 (Runtime Memory & Queue Manager): PyTorch's CUDACachingAllocator avoids slow cudaMalloc calls by recycling HBM blocks. Pinned host memory + async DMA copy engines move tensors over PCIe concurrently with compute streams. CUDA/HIP Graphs batch hundreds of kernel launches into one submission.",
      nvidia: {
        status: "partial",
        label: "Mixed (PyTorch Open / CUDA Runtime Closed)",
        summary: "PyTorch CUDACachingAllocator (open), CUDA Streams & Events, CUDA Graphs, Unified Memory (UVM), async cudaMemcpyAsync."
      },
      amd: {
        status: "open",
        label: "Open Source",
        summary: "PyTorch HIP Caching Allocator (open), HIP Streams & Events, HIP Graphs, HSA Signals & Queues, hipMemcpyAsync."
      },
      concepts: ["CUDACachingAllocator", "CUDA / HIP Streams", "CUDA / HIP Graphs", "Pinned (Page-Locked) Memory", "DMA Copy Engines", "Compute/Comm Overlap", "Unified Virtual Memory"],
      traceText: "The caching allocator hands out pre-reserved HBM slices, async DMA copies move host tensors over PCIe, and kernels are enqueued onto GPU streams.",
      traceReturnText: "Async DMA copies output logits/tokens from GPU HBM back to Pinned Host RAM, and CUDACachingAllocator recycles temporary VRAM blocks in nanoseconds.",
      repos: [
        { name: "pytorch/pytorch (CUDACachingAllocator)", url: "https://github.com/pytorch/pytorch/blob/main/c10/cuda/CUDACachingAllocator.cpp", vendor: "cross", status: "open", desc: "The exact C++ allocator that manages GPU memory pools for PyTorch on both CUDA and ROCm." },
        { name: "ROCm/clr", url: "https://github.com/ROCm/clr", vendor: "amd", status: "open", desc: "AMD Common Language Runtime: implements HIP streams, graphs, events, and memory management." },
        { name: "NVIDIA/cuda-samples", url: "https://github.com/NVIDIA/cuda-samples", vendor: "nvidia", status: "open", desc: "Official examples of streams, CUDA Graphs, async copies, and multi-GPU memory movement." }
      ]
    },
    {
      id: "L5",
      num: 5,
      name: "High-Performance Math & Attention Kernels",
      short: "Hand-tuned GEMM, FlashAttention, MoE, and FP8/INT4 kernels that saturate Tensor/Matrix Cores.",
      isSchedulerLayer: false,
      trainingNote: "Executes large compute-bound GEMMs (forward + dX + dW) and fused FlashAttention forward/backward kernels.",
      inferenceNote: "Executes decode-optimized split-KV FlashAttention / FlashInfer and quantized GEMV/GEMM kernels (FP8, AWQ, GPTQ, FP4).",
      memoryRole: "Explicitly tiles data from HBM -> Shared Memory (SRAM/LDS) -> Registers, hiding HBM latency via double-buffering / software pipelining (e.g., TMA on Hopper).",
      nvidia: {
        status: "partial",
        label: "Open Kernels + Closed cuBLAS/cuDNN",
        summary: "OPEN: CUTLASS (CuTe), CCCL (Thrust/CUB), FlashAttention, FlashInfer, cuDNN Frontend. CLOSED BINARIES: cuBLAS, cuBLASLt, cuDNN core."
      },
      amd: {
        status: "open",
        label: "Fully Open Source",
        summary: "Composable Kernel (CK), AITER (AI Tensor Engine), hipBLASLt, rocBLAS, MIOpen, rocWMMA — consolidated in ROCm/rocm-libraries."
      },
      concepts: ["Tiled GEMM", "FlashAttention (Online Softmax)", "Software Pipelining", "Warp Specialization", "FP8 / BF16 / INT4 Quantization", "Bank Conflicts"],
      traceText: "Heavy math executes inside tiled GPU kernels (CUTLASS / FlashAttention / CK / AITER) that stream tiles from HBM into on-chip SRAM and Tensor/Matrix Cores.",
      traceReturnText: "Kernel epilogue finishes scaling/quantization and writes output tiles from registers/SRAM back to HBM.",
      repos: [
        { name: "NVIDIA/cutlass", url: "https://github.com/NVIDIA/cutlass", vendor: "nvidia", status: "open", desc: "NVIDIA's flagship open-source CUDA C++ / CuTe templates for Tensor Core GEMM & Attention." },
        { name: "HazyResearch/ThunderKittens", url: "https://github.com/HazyResearch/ThunderKittens", vendor: "nvidia", status: "open", desc: "Stanford tile-level C++ DSL for writing warp-level Tensor Core AI kernels." },
        { name: "NVIDIA/cccl", url: "https://github.com/NVIDIA/cccl", vendor: "nvidia", status: "open", desc: "CUDA Core Compute Libraries: Thrust, CUB, and libcudacxx primitives." },
        { name: "Dao-AILab/flash-attention", url: "https://github.com/Dao-AILab/flash-attention", vendor: "cross", status: "open", desc: "IO-aware exact attention kernels (FA1/FA2/FA3) for NVIDIA CUDA and AMD ROCm." },
        { name: "flashinfer-ai/flashinfer", url: "https://github.com/flashinfer-ai/flashinfer", vendor: "nvidia", status: "open", desc: "High-performance kernel library for LLM serving (paged KV, MLA, sampling)." },
        { name: "ggml-org/llama.cpp", url: "https://github.com/ggml-org/llama.cpp", vendor: "cross", status: "open", desc: "C/C++ LLM inference engine & GGML quantized kernels across CUDA, ROCm/HIP, Vulkan, Metal, and CPU." },
        { name: "ROCm/rocm-libraries", url: "https://github.com/ROCm/rocm-libraries", vendor: "amd", status: "open", desc: "AMD's consolidated super-repo housing Composable Kernel, hipBLASLt, rocBLAS, and MIOpen." },
        { name: "ROCm/composable_kernel", url: "https://github.com/ROCm/composable_kernel", vendor: "amd", status: "open", desc: "AMD's tile-based C++ kernel programming model (AMD's counterpart to CUTLASS)." },
        { name: "ROCm/aiter", url: "https://github.com/ROCm/aiter", vendor: "amd", status: "open", desc: "AMD AI Tensor Engine for ROCm: production fused LLM kernels (MLA, MoE, FP8)." }
      ]
    },
    {
      id: "L4",
      num: 4,
      name: "Collective Communications & Multi-GPU Fabric",
      short: "High-speed GPU-to-GPU and node-to-node data movement (AllReduce, AllGather, All-to-All).",
      isSchedulerLayer: true,
      trainingNote: "Synchronizes gradients (AllReduce / ReduceScatter) and gathers sharded weights (AllGather) across hundreds or thousands of GPUs.",
      inferenceNote: "Runs low-latency Tensor Parallel AllReduce after every attention & MLP layer, plus All-to-All for Mixture-of-Experts routing.",
      memoryRole: "SCHEDULER #3 (Inter-GPU Data Mover): Bypasses CPU RAM completely using NVLink / Infinity Fabric and GPUDirect RDMA over InfiniBand/RoCE, writing directly from GPU A's HBM to GPU B's HBM.",
      nvidia: {
        status: "open",
        label: "Open Source",
        summary: "NCCL (NVIDIA Collective Communications Library) & NVSHMEM over NVLink, NVSwitch, and InfiniBand GPUDirect RDMA."
      },
      amd: {
        status: "open",
        label: "Open Source",
        summary: "RCCL (ROCm Collective Communications Library) & rocSHMEM over AMD Infinity Fabric and RoCE/InfiniBand RDMA."
      },
      concepts: ["AllReduce (Ring & Tree)", "ReduceScatter & AllGather", "All-to-All (MoE)", "NVLink / NVSwitch", "Infinity Fabric", "GPUDirect RDMA"],
      traceText: "When a layer spans multiple GPUs, NCCL / RCCL kernels transfer tensor slices directly over NVLink / Infinity Fabric or RDMA NICs.",
      traceReturnText: "Multi-GPU AllReduce / AllGather / RDMA KV transfers complete across NVLink or Infinity Fabric so all ranks hold synchronized activations.",
      repos: [
        { name: "NVIDIA/nccl", url: "https://github.com/NVIDIA/nccl", vendor: "nvidia", status: "open", desc: "NVIDIA's open-source multi-GPU & multi-node collective communication library." },
        { name: "NVIDIA/nvshmem", url: "https://github.com/NVIDIA/nvshmem", vendor: "nvidia", status: "open", desc: "OpenSHMEM-style GPU-initiated fine-grained communication across NVLink/RDMA." },
        { name: "ROCm/rccl", url: "https://github.com/ROCm/rccl", vendor: "amd", status: "open", desc: "AMD's open-source collective communications library (API-compatible with NCCL)." },
        { name: "ROCm/mori", url: "https://github.com/ROCm/mori", vendor: "amd", status: "open", desc: "AMD Modular RDMA Interface for high-bandwidth multi-node GPU networking & KV transfers." },
        { name: "ROCm/rocSHMEM", url: "https://github.com/ROCm/rocSHMEM", vendor: "amd", status: "open", desc: "GPU-initiated intra-kernel networking for AMD Instinct clusters." }
      ]
    },
    {
      id: "L3",
      num: 3,
      name: "GPU Compilers, Runtime APIs & IR",
      short: "Translates CUDA/HIP/Triton code into GPU machine instructions and submits work to the driver.",
      isSchedulerLayer: false,
      trainingNote: "Compiles kernels into device binaries (cubin / hsaco) and exposes low-level memory/stream/launch APIs.",
      inferenceNote: "Loads pre-compiled fatbins (SASS / AMDGPU ISA) and dispatches kernel launch packets into hardware command queues.",
      memoryRole: "Manages virtual address spaces (Unified Virtual Addressing) and writes AQL / pushbuffer packets that tell the GPU driver what to execute.",
      nvidia: {
        status: "closed",
        label: "Mostly Closed Source",
        summary: "CUDA Runtime (libcudart), Driver API (libcuda), nvcc & ptxas (PTX -> proprietary SASS) are closed-source. LLVM NVPTX backend is open."
      },
      amd: {
        status: "open",
        label: "Fully Open Source",
        summary: "HIP Runtime (ROCm/clr), ROCR-Runtime (HSA user-mode runtime), ROCm/llvm-project (AMDGPU backend compiling to documented CDNA ISA)."
      },
      concepts: ["PTX vs SASS", "AMDGPU ISA (CDNA)", "HSA / AQL Packets", "nvcc / ptxas", "LLVM IR", "CUDA Driver API vs Runtime API"],
      traceText: "Kernels are compiled down to hardware ISA (SASS on NVIDIA, AMDGPU ISA on AMD) and submitted via user-mode runtime queues.",
      traceReturnText: "Compiled machine ISA exits cleanly, freeing registers and signaling the runtime completion event.",
      repos: [
        { name: "ROCm/ROCR-Runtime", url: "https://github.com/ROCm/ROCR-Runtime", vendor: "amd", status: "open", desc: "AMD's open HSA user-mode runtime that talks directly to the Linux kernel driver." },
        { name: "ROCm/rocm-systems", url: "https://github.com/ROCm/rocm-systems", vendor: "amd", status: "open", desc: "AMD's umbrella repo for ROCm system runtimes, HIP, and tooling." },
        { name: "ROCm/llvm-project", url: "https://github.com/ROCm/llvm-project", vendor: "amd", status: "open", desc: "Open-source LLVM/Clang compiler generating native AMD GPU machine code." },
        { name: "llvm/llvm-project", url: "https://github.com/llvm/llvm-project", vendor: "cross", status: "open", desc: "Upstream LLVM containing both NVPTX (NVIDIA PTX) and AMDGPU compiler backends." },
        { name: "gfx-rs/wgpu", url: "https://github.com/gfx-rs/wgpu", vendor: "cross", status: "open", desc: "Safe, portable Rust WebGPU/WGSL runtime targeting Vulkan, Metal, DX12, and browsers (used by Burn & CubeCL)." }
      ]
    },
    {
      id: "L2",
      num: 2,
      name: "OS Kernel Driver, PCIe DMA & Hardware Schedulers",
      short: "Linux kernel-mode driver, GPU page tables, PCIe transfers, and hardware command processors.",
      isSchedulerLayer: true,
      trainingNote: "Maps GPU memory pages, handles PCIe/NVLink peer-to-peer DMA, and arbitrates multi-process GPU access.",
      inferenceNote: "Rings the GPU hardware doorbell to wake the Command Processor / GSP when new kernel packets arrive.",
      memoryRole: "SCHEDULER #4 (OS & Hardware Scheduler): Manages GPU virtual-to-physical page tables (MMU), pins CPU pages for PCIe DMA, handles page faults for Unified Memory, and schedules hardware queues onto compute engines.",
      nvidia: {
        status: "partial",
        label: "Open Kernel Module + Closed GSP Firmware",
        summary: "NVIDIA/open-gpu-kernel-modules (dual GPL/MIT Linux kernel driver for Turing+) is OPEN. GSP RISC-V firmware blob & user-mode libcuda.so are closed."
      },
      amd: {
        status: "open",
        label: "Fully Upstream Open Source",
        summary: "Linux kernel drivers/gpu/drm/amd/amdgpu + amdkfd (Kernel Fusion Driver) are fully upstream in mainline Linux."
      },
      concepts: ["PCIe BAR & DMA Rings", "GPU MMU & Page Tables", "Doorbell Registers", "NVIDIA GSP Firmware", "AMD KFD (amdkfd)", "Hardware Scheduler (HWS)"],
      traceText: "The user-mode runtime rings a hardware doorbell; the OS kernel driver & GPU Command Processor schedule work queues and DMA transfers onto the silicon.",
      traceReturnText: "GPU hardware raises a completion fence/interrupt; the Linux kernel driver & GSP/MES mark the command queue slot complete.",
      repos: [
        { name: "NVIDIA/open-gpu-kernel-modules", url: "https://github.com/NVIDIA/open-gpu-kernel-modules", vendor: "nvidia", status: "open", desc: "NVIDIA's official dual GPL/MIT open-source Linux GPU kernel driver modules." },
        { name: "torvalds/linux (amdgpu)", url: "https://github.com/torvalds/linux/tree/master/drivers/gpu/drm/amd", vendor: "amd", status: "open", desc: "AMD's upstream mainline Linux GPU kernel driver (amdgpu + amdkfd compute driver)." },
        { name: "ROCm/amdgpu", url: "https://github.com/ROCm/amdgpu", vendor: "amd", status: "open", desc: "AMD's public ROCm Linux kernel driver fork (amdgpu + amdkfd compute scheduler)." }
      ]
    },
    {
      id: "L1",
      num: 1,
      name: "Physical GPU Silicon Architecture",
      short: "Streaming Multiprocessors / Compute Units, Tensor/Matrix Cores, SRAM, and HBM3e memory.",
      isSchedulerLayer: true,
      trainingNote: "Executes massive FP8/BF16 matrix multiply-accumulate (MMA/MFMA) instructions across hundreds of SMs/CUs simultaneously.",
      inferenceNote: "During decode, HBM bandwidth (TB/s) is the bottleneck; during prefill, Tensor/Matrix Core FLOPs are the bottleneck.",
      memoryRole: "SCHEDULER #5 (On-Chip Warp/Wavefront Scheduler): Inside every SM/CU, hardware warp schedulers switch between dozens of active warps/wavefronts in a single clock cycle to hide HBM memory latency (~400+ cycles).",
      nvidia: {
        status: "closed",
        label: "Proprietary Silicon (Documented Arch)",
        summary: "Hopper (H100/H200) & Blackwell (B200): SMs, Warps (32 threads), Tensor Cores (WGMMA/tcgen05), TMA, Registers, Shared Mem (SRAM), L2, HBM3e."
      },
      amd: {
        status: "closed",
        label: "Proprietary Silicon (Open ISA Docs)",
        summary: "CDNA3/CDNA4 (MI300X/MI325X/MI355X): Compute Units (CUs), Wavefronts (64 threads), Matrix Cores (MFMA), VGPR/SGPR, LDS, Infinity Cache, HBM3e."
      },
      concepts: ["SM vs Compute Unit (CU)", "Warp (32) vs Wavefront (64)", "Tensor Cores vs Matrix Cores", "SRAM / LDS", "Register File", "HBM3e Bandwidth", "Roofline Model"],
      traceText: "Hardware warp/wavefront schedulers issue Tensor/Matrix Core instructions every cycle, reading operands from registers/SRAM and writing results back to HBM.",
      traceReturnText: "SMs / Compute Units flush final output tiles through L2 / Infinity Cache into HBM3e.",
      repos: [
        { name: "NVIDIA CUDA Programming Guide", url: "https://docs.nvidia.com/cuda/cuda-programming-guide/index.html", vendor: "nvidia", status: "open", desc: "NVIDIA's official CUDA Programming Guide & Hopper/Blackwell Architecture documentation." },
        { name: "AMD CDNA ISA Documentation", url: "https://rocm.docs.amd.com/en/latest/reference/gpu-arch-specs.html", vendor: "amd", status: "open", desc: "AMD's public GPU hardware specifications and complete CDNA ISA manuals." }
      ]
    }
  ],

  repoDirectory: [
    // NVIDIA
    { name: "NVIDIA/cutlass", url: "https://github.com/NVIDIA/cutlass", vendor: "nvidia", status: "open", layer: "L5 — Math Kernels", desc: "CUDA C++ & CuTe templates for Tensor Core GEMM, Attention, and fused epilogues. The closest open-source equivalent to cuBLAS." },
    { name: "NVIDIA/cccl", url: "https://github.com/NVIDIA/cccl", vendor: "nvidia", status: "open", layer: "L5 — Math Kernels", desc: "CUDA Core Compute Libraries (Thrust, CUB, libcudacxx) — warp/block/device parallel primitives." },
    { name: "NVIDIA/nccl", url: "https://github.com/NVIDIA/nccl", vendor: "nvidia", status: "open", layer: "L4 — Collectives", desc: "Multi-GPU & multi-node collective communications (AllReduce, AllGather, ReduceScatter) over NVLink and InfiniBand." },
    { name: "NVIDIA/nvshmem", url: "https://github.com/NVIDIA/nvshmem", vendor: "nvidia", status: "open", layer: "L4 — Collectives", desc: "GPU-initiated fine-grained memory communication across nodes." },
    { name: "NVIDIA/open-gpu-kernel-modules", url: "https://github.com/NVIDIA/open-gpu-kernel-modules", vendor: "nvidia", status: "open", layer: "L2 — OS Driver", desc: "Dual GPL/MIT Linux kernel-mode GPU driver source code for Turing, Ampere, Ada, Hopper, and Blackwell." },
    { name: "NVIDIA/Megatron-LM", url: "https://github.com/NVIDIA/Megatron-LM", vendor: "nvidia", status: "open", layer: "L9 — Orchestration", desc: "Large-scale distributed LLM training framework (3D parallelism, FP8, MoE)." },
    { name: "NVIDIA/TensorRT-LLM", url: "https://github.com/NVIDIA/TensorRT-LLM", vendor: "nvidia", status: "open", layer: "L9 — Orchestration", desc: "High-performance LLM inference engine with custom CUDA kernels and in-flight batching." },
    { name: "NVIDIA/TransformerEngine", url: "https://github.com/NVIDIA/TransformerEngine", vendor: "nvidia", status: "open", layer: "L7 — Compilers/DSLs", desc: "FP8/FP4 mixed-precision Transformer building blocks and fused kernels." },
    { name: "NVIDIA/cudnn-frontend", url: "https://github.com/NVIDIA/cudnn-frontend", vendor: "nvidia", status: "partial", layer: "L5 — Math Kernels", desc: "Open C++/Python graph API wrapper around the closed-source cuDNN binary backend." },
    { name: "cuBLAS / cuDNN / nvcc / ptxas", url: "https://developer.nvidia.com/cuda-toolkit", vendor: "nvidia", status: "closed", layer: "L3 & L5 — Core Toolkit", desc: "Closed-source binary math libraries, CUDA runtime/driver (libcuda.so), and PTX-to-SASS assembler." },

    // AMD
    { name: "ROCm/rocm-libraries", url: "https://github.com/ROCm/rocm-libraries", vendor: "amd", status: "open", layer: "L5 — Math Kernels", desc: "AMD's consolidated super-repo containing Composable Kernel, hipBLASLt, rocBLAS, MIOpen, and more." },
    { name: "ROCm/composable_kernel", url: "https://github.com/ROCm/composable_kernel", vendor: "amd", status: "open", layer: "L5 — Math Kernels", desc: "AMD's tile-based HIP C++ kernel library for GEMM, FlashAttention, and fused ML ops (AMD's CUTLASS)." },
    { name: "ROCm/aiter", url: "https://github.com/ROCm/aiter", vendor: "amd", status: "open", layer: "L5 — Math Kernels", desc: "AI Tensor Engine for ROCm: production fused kernels (MLA, MoE, FP8/INT4) mixing Triton, CK, and assembly." },
    { name: "ROCm/hipBLASLt", url: "https://github.com/ROCm/hipBLASLt", vendor: "amd", status: "open", layer: "L5 — Math Kernels", desc: "Open-source flexible GEMM library with FP8/BF16/MXFP support for Instinct GPUs." },
    { name: "ROCm/rccl", url: "https://github.com/ROCm/rccl", vendor: "amd", status: "open", layer: "L4 — Collectives", desc: "ROCm Collective Communications Library for multi-GPU Infinity Fabric and RDMA scaling." },
    { name: "ROCm/triton", url: "https://github.com/ROCm/triton", vendor: "amd", status: "open", layer: "L7 — Compilers/DSLs", desc: "AMD's ROCm-optimized Triton kernel compiler." },
    { name: "ROCm/clr", url: "https://github.com/ROCm/clr", vendor: "amd", status: "open", layer: "L6 & L3 — Runtime", desc: "Common Language Runtime implementing the HIP runtime API, streams, graphs, and OpenCL." },
    { name: "ROCm/ROCR-Runtime", url: "https://github.com/ROCm/ROCR-Runtime", vendor: "amd", status: "open", layer: "L3 — Runtime/IR", desc: "HSA user-mode runtime that creates AQL queues and talks directly to the Linux amdkfd driver." },
    { name: "ROCm/rocm-systems", url: "https://github.com/ROCm/rocm-systems", vendor: "amd", status: "open", layer: "L3 — Runtime/IR", desc: "AMD's consolidated repository for ROCm system-level runtimes and tooling." },
    { name: "ROCm/llvm-project", url: "https://github.com/ROCm/llvm-project", vendor: "amd", status: "open", layer: "L3 — Compiler", desc: "Open-source LLVM/Clang compiler generating native AMDGPU machine code." },
    { name: "torvalds/linux (amdgpu + amdkfd)", url: "https://github.com/torvalds/linux/tree/master/drivers/gpu/drm/amd", vendor: "amd", status: "open", layer: "L2 — OS Driver", desc: "Mainline Linux open-source AMD GPU graphics and compute kernel driver." },

    // Cross-Vendor
    { name: "pytorch/pytorch", url: "https://github.com/pytorch/pytorch", vendor: "cross", status: "open", layer: "L8 & L6 — Framework", desc: "Core DL framework, ATen, Autograd, TorchInductor, and CUDACachingAllocator (supports CUDA & ROCm)." },
    { name: "tracel-ai/burn", url: "https://github.com/tracel-ai/burn", vendor: "cross", status: "open", layer: "L8 — Framework (Rust)", desc: "Rust deep learning framework with dynamic graphs, kernel fusion, and CubeCL CUDA/ROCm/WGPU backends." },
    { name: "huggingface/candle", url: "https://github.com/huggingface/candle", vendor: "cross", status: "open", layer: "L8 — Framework (Rust)", desc: "Minimalist Rust ML framework for lightweight LLM inference on CUDA, Metal, and CPU." },
    { name: "ml-explore/mlx", url: "https://github.com/ml-explore/mlx", vendor: "cross", status: "open", layer: "L8 — Framework (Apple Silicon)", desc: "Apple's unified-memory array & ML framework with lazy evaluation and Metal kernels." },
    { name: "onnx/onnx", url: "https://github.com/onnx/onnx", vendor: "cross", status: "open", layer: "L8 & L7 — Graph Format", desc: "Open Neural Network Exchange standard graph format bridging frameworks and inference runtimes." },
    { name: "microsoft/onnxruntime", url: "https://github.com/microsoft/onnxruntime", vendor: "cross", status: "open", layer: "L9 & L7 — Inference Runtime", desc: "Cross-platform inference engine with CUDA, TensorRT, ROCm, DirectML, and WebGPU execution providers." },
    { name: "triton-lang/triton", url: "https://github.com/triton-lang/triton", vendor: "cross", status: "open", layer: "L7 — Compilers/DSLs", desc: "Block-level GPU kernel language targeting both NVIDIA PTX and AMD AMDGPU." },
    { name: "tracel-ai/cubecl", url: "https://github.com/tracel-ai/cubecl", vendor: "cross", status: "open", layer: "L7 — Compilers/DSLs (Rust)", desc: "Rust GPU compute language & JIT compiler compiling #[cube] kernels to CUDA, ROCm/HIP, Vulkan, WGPU, and Metal." },
    { name: "apache/tvm", url: "https://github.com/apache/tvm", vendor: "cross", status: "open", layer: "L7 — Compilers/DSLs", desc: "Open-source ML compiler stack targeting CUDA, ROCm, Vulkan, Metal, and WebGPU." },
    { name: "modular/modular", url: "https://github.com/modular/modular", vendor: "cross", status: "open", layer: "L7 — Compilers/DSLs", desc: "Mojo GPU programming language & MAX AI engine for NVIDIA and AMD GPUs." },
    { name: "iree-org/iree", url: "https://github.com/iree-org/iree", vendor: "cross", status: "open", layer: "L7 — Compilers/DSLs", desc: "MLIR-based end-to-end ML compiler and runtime across NVIDIA, AMD, and edge hardware." },
    { name: "gfx-rs/wgpu", url: "https://github.com/gfx-rs/wgpu", vendor: "cross", status: "open", layer: "L3 — Portable GPU Runtime", desc: "Rust WebGPU/WGSL runtime targeting Vulkan, Metal, DX12, and browsers (powers Burn & CubeCL portable GPU compute)." },
    { name: "mlc-ai/mlc-llm", url: "https://github.com/mlc-ai/mlc-llm", vendor: "cross", status: "open", layer: "L9 — Universal LLM Runtime", desc: "Compiles LLMs via TVM for native deployment on CUDA, ROCm, Vulkan, Metal, and WebGPU." },
    { name: "ml-explore/mlx-lm", url: "https://github.com/ml-explore/mlx-lm", vendor: "cross", status: "open", layer: "L9 — Apple Silicon LLM", desc: "LLM inference and LoRA fine-tuning on Apple Silicon using MLX." },
    { name: "HazyResearch/ThunderKittens", url: "https://github.com/HazyResearch/ThunderKittens", vendor: "nvidia", status: "open", layer: "L5 — Math Kernels", desc: "Stanford tile-level C++ DSL for writing high-performance NVIDIA Tensor Core kernels." },
    { name: "ggml-org/llama.cpp", url: "https://github.com/ggml-org/llama.cpp", vendor: "cross", status: "open", layer: "L9 & L5 — Local Inference / Kernels", desc: "C/C++ LLM inference engine & GGML quantized kernels across CUDA, ROCm/HIP, Vulkan, Metal, and CPU." },
    { name: "Dao-AILab/flash-attention", url: "https://github.com/Dao-AILab/flash-attention", vendor: "cross", status: "open", layer: "L5 — Math Kernels", desc: "IO-aware exact attention kernels for CUDA and ROCm." },
    { name: "vllm-project/vllm", url: "https://github.com/vllm-project/vllm", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "Production LLM serving engine with PagedAttention (CUDA & ROCm)." },
    { name: "sgl-project/sglang", url: "https://github.com/sgl-project/sglang", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "High-speed LLM serving with RadixAttention (CUDA & ROCm)." },
    { name: "LMCache/LMCache", url: "https://github.com/LMCache/LMCache", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "KV-cache tiering and offloading across GPU HBM, CPU RAM, and NVMe/SSD." },
    { name: "ai-dynamo/dynamo", url: "https://github.com/ai-dynamo/dynamo", vendor: "nvidia", status: "open", layer: "L9 — Orchestration", desc: "NVIDIA Dynamo datacenter-scale disaggregated prefill/decode serving framework." },
    { name: "pytorch/torchtitan", url: "https://github.com/pytorch/torchtitan", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "PyTorch-native 4D parallel distributed LLM training platform (FSDP2/TP/PP/CP)." },
    { name: "huggingface/picotron", url: "https://github.com/huggingface/picotron", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "Minimal, readable 4D-parallelism distributed LLM trainer." },
    { name: "GeeeekExplorer/nano-vllm", url: "https://github.com/GeeeekExplorer/nano-vllm", vendor: "cross", status: "open", layer: "L9 — Orchestration", desc: "Compact ~1,200-line educational vLLM implementation with Triton KV kernels." },
    { name: "ROCm/mori", url: "https://github.com/ROCm/mori", vendor: "amd", status: "open", layer: "L4 — Collectives", desc: "AMD Modular RDMA Interface for high-bandwidth multi-node GPU networking." }
  ],

  resources: [
    // YouTube & Courses
    { title: "GPU MODE (YouTube & Discord)", type: "video", layers: ["L5", "L6", "L7", "L1"], url: "https://www.youtube.com/@GPUMODE", author: "Mark Saroufim, Andreas Köpf & Community", desc: "The single best open lecture series on GPU kernel engineering: CUDA, Triton, CUTLASS, FlashAttention, PyTorch internals, and AMD ROCm." },
    { title: "Stanford CS336: Language Modeling from Scratch", type: "video", layers: ["L10", "L9", "L5", "L4"], url: "https://stanford-cs336.github.io/", author: "Percy Liang & Tatsu Hashimoto", desc: "End-to-end systems course covering tokenization, Transformer math, GPU kernels, parallelism, and scaling laws." },
    { title: "Andrej Karpathy — Neural Networks: Zero to Hero & llm.c", type: "video", layers: ["L10", "L8", "L5"], url: "https://www.youtube.com/@AndrejKarpathy", author: "Andrej Karpathy", desc: "From building micrograd & GPT-2 in Python to optimizing raw CUDA kernels in llm.c." },
    { title: "CMU 15-418 / 15-618: Parallel Computer Architecture", type: "video", layers: ["L1", "L2", "L6"], url: "https://www.cs.cmu.edu/~418/", author: "Carnegie Mellon University", desc: "Crystal-clear mental models of SIMD/SIMT, memory bandwidth, cache coherence, and GPU hardware scheduling." },
    { title: "Umar Jamil — Coding Transformers, FlashAttention & vLLM", type: "video", layers: ["L10", "L9", "L5"], url: "https://www.youtube.com/@umarjamilai", author: "Umar Jamil", desc: "Line-by-line code walkthroughs of Llama, KV caching, LoRA, and modern LLM internals." },
    { title: "Aleksa Gordić — The AI Epiphany (DeepSeek, CUDA, Systems)", type: "video", layers: ["L9", "L5", "L4"], url: "https://www.youtube.com/@TheAIEpiphany", author: "Aleksa Gordić", desc: "Deep technical breakdowns of DeepSeek-V3, FlashAttention, and GPU systems architecture." },

    // Books & Deep-Dive Guides
    { title: "Programming Massively Parallel Processors (PMPP, 4th Ed.)", type: "book", layers: ["L5", "L1", "L6"], url: "https://www.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-323-91231-0", author: "Wen-mei Hwu, David Kirk, Izzat El Hajj", desc: "The canonical textbook on GPU architecture, tiling, coalescing, reduction, and parallel patterns." },
    { title: "The Ultra-Scale Playbook: Training LLMs on GPU Clusters", type: "book", layers: ["L9", "L4", "L6"], url: "https://huggingface.co/spaces/nanotron/ultrascale-playbook", author: "Hugging Face Nanotron Team", desc: "Interactive visual book explaining DP, TP, PP, CP, EP, ZeRO, memory budgets, and compute/comm overlap." },
    { title: "How to Scale Your Model (JAX/TPU & GPU Roofline Book)", type: "book", layers: ["L9", "L4", "L1"], url: "https://jax-ml.github.io/scaling-book/", author: "Google DeepMind (Jacob Austin et al.)", desc: "First-principles arithmetic intensity, roofline math, and sharding formulas that apply to any accelerator." },
    { title: "Making Deep Learning Go Brrrr From First Principles", type: "book", layers: ["L7", "L6", "L1"], url: "https://horace.io/brrr_intro.html", author: "Horace He", desc: "Essential read explaining compute-bound vs memory-bandwidth-bound vs overhead-bound GPU execution." },
    { title: "How to Optimize a CUDA Matmul Kernel for cuBLAS-like Performance", type: "book", layers: ["L5", "L1"], url: "https://siboehm.com/articles/22/CUDA-MMM", author: "Simon Boehm", desc: "Step-by-step worklog taking a naive GEMM from 1% to >90% of cuBLAS speed with clear diagrams." },
    { title: "PyTorch Internals", type: "book", layers: ["L8", "L6"], url: "http://blog.ezyang.com/2019/05/pytorch-internals/", author: "Edward Z. Yang", desc: "Classic deep dive into Tensors, Storage, Strides, and the C++ ATen dispatcher." },
    { title: "Inside vLLM: Anatomy of a High-Throughput LLM Serving System", type: "book", layers: ["L9", "L6"], url: "https://www.aleksagordic.com/blog/vllm", author: "Aleksa Gordić", desc: "Modern architectural walkthrough of vLLM's scheduler, KV block manager, and worker loop." },
    { title: "Transformer Inference Arithmetic", type: "book", layers: ["L9", "L1"], url: "https://kipp.ly/transformer-inference-arithmetic/", author: "kipply", desc: "Back-of-the-envelope math for KV-cache sizing, prefill FLOPs, and decode memory bandwidth." },
    { title: "Machine Learning Engineering Open Book", type: "book", layers: ["L9", "L4", "L2"], url: "https://github.com/stas00/ml-engineering", author: "Stas Bekman", desc: "Battle-tested field guide to multi-GPU training, NCCL/RCCL debugging, and cluster hardware." },
    { title: "Interactive Linux Kernel Map", type: "practice", layers: ["L2"], url: "https://makelinux.github.io/kernel/map/", author: "MakeLinux", desc: "Interactive architectural map of Linux kernel subsystems including DRM, PCIe, and memory management." },
    { title: "AMD GPUOpen Architecture & ISA Documentation", type: "book", layers: ["L1", "L3"], url: "https://gpuopen.com/amd-gpu-architecture-programming-documentation/", author: "AMD GPUOpen", desc: "Public CDNA/RDNA ISA manuals, Wave32/Wave64 execution model, and LDS/Matrix Core specs." },

    // Interactive & Practice
    { title: "Sasha Rush — GPU Puzzles", type: "practice", layers: ["L5", "L1"], url: "https://github.com/srush/GPU-Puzzles", author: "Sasha Rush", desc: "Interactive notebook puzzles that teach GPU thread indexing, shared memory, and tiling." },
    { title: "Triton Puzzles", type: "practice", layers: ["L7", "L5"], url: "https://github.com/srush/Triton-Puzzles", author: "Sasha Rush", desc: "Learn block-level GPU kernel programming in Python with Triton." },
    { title: "Modal GPU Glossary", type: "practice", layers: ["L1", "L2", "L3", "L5", "L6"], url: "https://modal.com/gpu-glossary", author: "Modal Labs", desc: "Clean hyperlinked reference of GPU hardware, CUDA software, and memory hierarchy terms." },

    // Seminal Research Papers
    { title: "FlashAttention & FlashAttention-2 / 3", type: "paper", layers: ["L5", "L1"], url: "https://arxiv.org/abs/2205.14135", author: "Tri Dao et al. (2022–2024)", desc: "IO-aware exact attention: shows why SRAM tiling beats HBM round-trips even with extra FLOPs." },
    { title: "Efficient Memory Management for Large Language Model Serving with PagedAttention (vLLM)", type: "paper", layers: ["L9", "L6"], url: "https://arxiv.org/abs/2309.06180", author: "Woosuk Kwon et al. (SOSP 2023)", desc: "Applies OS virtual memory paging to LLM KV caches, eliminating fragmentation." },
    { title: "Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism", type: "paper", layers: ["L9", "L4"], url: "https://arxiv.org/abs/1909.08053", author: "Mohammad Shoeybi et al. (NVIDIA, 2019)", desc: "Introduces intra-layer Tensor Parallelism for Transformers." },
    { title: "ZeRO: Memory Optimizations Toward Training Trillion Parameter Models", type: "paper", layers: ["L9", "L6", "L4"], url: "https://arxiv.org/abs/1910.02054", author: "Samyam Rajbhandari et al. (Microsoft, 2020)", desc: "Partitions optimizer states, gradients, and parameters across data-parallel GPUs." },
    { title: "DeepSeek-V3 Technical Report", type: "paper", layers: ["L10", "L9", "L5", "L4"], url: "https://arxiv.org/abs/2412.19437", author: "DeepSeek-AI (2024)", desc: "Masterclass in full-stack co-design: MLA, FP8 mixed-precision GEMM, DualPipe overlap, and PTX-level comm tuning." },
    { title: "PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation", type: "paper", layers: ["L8", "L7"], url: "https://doi.org/10.1145/3620665.3640366", author: "Jason Ansel et al. (ASPLOS 2024)", desc: "Explains exactly how TorchDynamo, AOTAutograd, and TorchInductor work under the hood." },
    { title: "Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations", type: "paper", layers: ["L7", "L5"], url: "https://www.eecs.harvard.edu/~htk/publication/2019-mapl-tillet-kung-cox.pdf", author: "Philippe Tillet, H. T. Kung, David Cox (2019)", desc: "The foundational paper behind block-level GPU programming." },
    { title: "SGLang: Efficient Execution of Structured Language Model Programs (RadixAttention)", type: "paper", layers: ["L9", "L6"], url: "https://arxiv.org/abs/2312.07104", author: "Lianmin Zheng et al. (2024)", desc: "Introduces RadixAttention radix-tree prefix caching for automatic KV reuse across requests." },
    { title: "Orca: A Distributed Serving System for Transformer-Based Generative Models", type: "paper", layers: ["L9"], url: "https://www.usenix.org/conference/osdi22/presentation/yu", author: "Gyeong-In Yu et al. (OSDI 2022)", desc: "Introduced iteration-level Continuous Batching to eliminate static batch padding waste." },
    { title: "Sarathi-Serve: Taming Throughput-Latency Tradeoff in LLM Inference (Chunked Prefill)", type: "paper", layers: ["L9"], url: "https://arxiv.org/abs/2403.02310", author: "Amey Agrawal et al. (OSDI 2024)", desc: "Shows how chunked prefills piggyback decode steps to protect time-per-output-token (TPOT)." },
    { title: "DistServe: Disaggregating Prefill and Decoding for Goodput-Optimized LLM Serving", type: "paper", layers: ["L9", "L4"], url: "https://arxiv.org/abs/2401.09670", author: "Yinmin Zhong et al. (OSDI 2024)", desc: "Separates compute-bound prefill and bandwidth-bound decode onto dedicated GPU pools." }
  ],

  roadmap: [
    {
      id: "P0",
      phase: "Phase 0 — Breadth-First Orientation (1–2 Weeks)",
      goal: "Build a rock-solid mental map of all 10 layers before diving deep into any one of them.",
      items: [
        { id: "p0-1", text: 'Trace a single forward pass of an LLM from Python (L10) down to HBM &amp; Tensor/Matrix Cores (L1) using the <a href="index.html">Interactive Map</a>.' },
        { id: "p0-2", text: 'Read Horace He\'s <a href="https://horace.io/brrr_intro.html" target="_blank" rel="noopener noreferrer">Making Deep Learning Go Brrrr</a> to internalize Compute-Bound vs Memory-Bound vs Overhead-Bound.' },
        { id: "p0-3", text: "Understand the 5 schedulers in the stack: vLLM/Megatron (L9), PyTorch Caching Allocator &amp; Streams (L6), NCCL/RCCL (L4), OS Driver/HWS (L2), and Warp/Wavefront Scheduler (L1)." },
        { id: "p0-4", text: 'Inspect one NVIDIA repo (<a href="https://github.com/NVIDIA/cutlass" target="_blank" rel="noopener noreferrer">NVIDIA/cutlass</a>) and one AMD repo (<a href="https://github.com/ROCm/composable_kernel" target="_blank" rel="noopener noreferrer">ROCm/composable_kernel</a>) side-by-side to see how vendor kernels are organized.' }
      ]
    },
    {
      id: "P1",
      phase: "Phase 1 — Model Math & Framework Internals (L10 -> L8)",
      goal: "Remove the magic from PyTorch tensors, autograd, and Transformer memory math.",
      items: [
        { id: "p1-1", text: "Implement a minimal GPT / Llama Transformer from scratch in PyTorch (RoPE, GQA, RMSNorm, SwiGLU, KV Cache)." },
        { id: "p1-2", text: "Calculate exact memory footprints by hand: weights, activations, KV cache per token, and AdamW optimizer states." },
        { id: "p1-3", text: 'Learn how PyTorch\'s Dispatcher, Strides, and <a href="https://github.com/pytorch/pytorch/blob/main/c10/cuda/CUDACachingAllocator.cpp" target="_blank" rel="noopener noreferrer">CUDACachingAllocator</a> work; profile a script with <code>torch.profiler</code>.' }
      ]
    },
    {
      id: "P2",
      phase: "Phase 2 — Serving, Parallelism & Memory Scheduling (L9, L6, L4)",
      goal: "Master how real clusters train and serve LLMs without running out of memory or idling GPUs.",
      items: [
        { id: "p2-1", text: 'Read <a href="https://huggingface.co/spaces/nanotron/ultrascale-playbook" target="_blank" rel="noopener noreferrer">The Ultra-Scale Playbook</a> (DP, ZeRO/FSDP, TP, PP, CP, EP) and understand AllReduce vs ReduceScatter/AllGather.' },
        { id: "p2-2", text: 'Read the <a href="https://arxiv.org/abs/2309.06180" target="_blank" rel="noopener noreferrer">vLLM PagedAttention paper</a> and benchmark TTFT vs TPOT locally or on a cloud GPU.' },
        { id: "p2-3", text: "Experiment with CUDA/HIP Streams, Pinned Memory, and CUDA Graphs to see CPU launch overhead disappear." }
      ]
    },
    {
      id: "P3",
      phase: "Phase 3 — Compilers & Kernel DSLs (L7)",
      goal: "Write fused GPU kernels in Python and understand what torch.compile actually emits.",
      items: [
        { id: "p3-1", text: "Run <code>torch.compile</code> with <code>TORCH_LOGS=output_code</code> to read the generated Triton kernels." },
        { id: "p3-2", text: 'Complete Sasha Rush\'s <a href="https://github.com/srush/Triton-Puzzles" target="_blank" rel="noopener noreferrer">Triton Puzzles</a> and write a fused Softmax + RMSNorm kernel in Triton.' },
        { id: "p3-3", text: "Benchmark your Triton kernel against eager PyTorch and verify roofline memory bandwidth utilization." }
      ]
    },
    {
      id: "P4",
      phase: "Phase 4 — Bare-Metal GPU Kernels & Silicon (L5, L3, L2, L1)",
      goal: "Go all the way down to CUDA/HIP C++, shared memory tiling, and hardware profilers.",
      items: [
        { id: "p4-1", text: 'Read <a href="https://www.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-323-91231-0" target="_blank" rel="noopener noreferrer">PMPP</a> chapters 1–6 and solve Sasha Rush\'s <a href="https://github.com/srush/GPU-Puzzles" target="_blank" rel="noopener noreferrer">GPU Puzzles</a>.' },
        { id: "p4-2", text: 'Follow Simon Boehm\'s <a href="https://siboehm.com/articles/22/CUDA-MMM" target="_blank" rel="noopener noreferrer">CUDA Matmul guide</a> from naive kernel &rarr; shared-memory tiling &rarr; 2D register blocking &rarr; vectorized loads.' },
        { id: "p4-3", text: 'Implement a minimal <a href="https://arxiv.org/abs/2205.14135" target="_blank" rel="noopener noreferrer">FlashAttention</a> kernel and profile it with Nsight Compute (NVIDIA) or rocprof (AMD).' },
        { id: "p4-4", text: 'Explore <a href="https://github.com/NVIDIA/cutlass" target="_blank" rel="noopener noreferrer">NVIDIA/cutlass</a> (CuTe) or <a href="https://github.com/ROCm/composable_kernel" target="_blank" rel="noopener noreferrer">ROCm/composable_kernel</a> + <a href="https://github.com/ROCm/aiter" target="_blank" rel="noopener noreferrer">ROCm/aiter</a> to see production Tensor/Matrix Core kernels.' }
      ]
    }
  ]
};
