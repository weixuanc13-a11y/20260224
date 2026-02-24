import React, { useState, useRef } from 'react';

export default function RecordingComponent({ userId, questionId }) {
  const [recording, setRecording] = useState(false);
  const [blobUrl, setBlobUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream);
    mediaRecorderRef.current = mr;
    chunksRef.current = [];
    mr.ondataavailable = e => chunksRef.current.push(e.data);
    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      setBlobUrl(URL.createObjectURL(blob));
    };
    mr.start();
    setRecording(true);
  }

  function stopRecording() {
    mediaRecorderRef.current && mediaRecorderRef.current.stop();
    setRecording(false);
  }

  async function upload() {
    const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
    const fd = new FormData();
    fd.append('audio', blob, 'response.webm');
    fd.append('userId', userId);
    fd.append('questionId', questionId);
    const resp = await fetch('/api/v1/speaking/submit', { method: 'POST', body: fd });
    return resp.json();
  }

  return (
    <div>
      <button onClick={startRecording} disabled={recording}>开始录音</button>
      <button onClick={stopRecording} disabled={!recording}>停止</button>
      {blobUrl && <audio src={blobUrl} controls />}
      <button onClick={upload} disabled={!blobUrl}>上传提交</button>
    </div>
  );
}