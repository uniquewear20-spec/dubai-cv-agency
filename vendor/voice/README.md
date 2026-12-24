# The interviewers' voice

These files let the website speak in its own voice, on its own server, without an outside service.

| Files | What | From | Licence |
|---|---|---|---|
| `duration_predictor.onnx`, `text_encoder.onnx`, `vector_estimator.onnx`, `vocoder.onnx`, `voices.f32`, `chars.i16` | Supertonic 3, 8-bit version (voices and character table repacked, weights unchanged) | Supertone Inc., through the k2-fsa/sherpa-onnx model releases | Model: OpenRAIL-M (https://huggingface.co/supertone-oss-archive/supertonic-3/blob/main/LICENSE), sample code: MIT, Copyright (c) 2025 Supertone Inc. |
| `libonnxruntime.so.1`, `onnxruntime_binding.node` | ONNX Runtime 1.31.1 for Linux x64 (from the npm package onnxruntime-node) | Microsoft Corporation | MIT |

OpenRAIL-M allows commercial use with conditions on how it is used. The ones that matter here: people must be told that the
voice is made by a computer (the interview room, the setup and the preview say so), and it must not be used to impersonate
or deceive anyone. Keep this file with the model if it is copied elsewhere.
