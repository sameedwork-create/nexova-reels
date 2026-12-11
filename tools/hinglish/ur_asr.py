import sherpa_onnx, soundfile as sf, sys, numpy as np, glob
d='/home/claude/tts/sherpa-onnx-whisper-small/'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'small-encoder.onnx',decoder=d+'small-decoder.int8.onnx',tokens=d+'small-tokens.txt',language='ur',task='transcribe',num_threads=2)
for f in sys.argv[1:]:
    y,sr=sf.read(f,dtype='float32')
    if y.ndim>1:y=y[:,0]
    if sr!=16000:
        import subprocess
        subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-ar','16000','-ac','1','/tmp/_a.wav'],check=True); y,sr=sf.read('/tmp/_a.wav',dtype='float32')
    s=r.create_stream(); s.accept_waveform(sr,y); r.decode_stream(s); print(f.split('/')[-1],'->',s.result.text)
