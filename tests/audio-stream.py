from __future__ import annotations

import asyncio
import sys
import tempfile
import types
import unittest
from pathlib import Path
from urllib.parse import urlsplit

if "decky" not in sys.modules:
    decky = types.ModuleType("decky")
    decky.DECKY_PLUGIN_SETTINGS_DIR = tempfile.gettempdir()
    decky.logger = types.SimpleNamespace(info=lambda *_: None, warning=lambda *_: None, error=lambda *_: None)
    sys.modules["decky"] = decky
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from main import Plugin


class AudioStreamTests(unittest.IsolatedAsyncioTestCase):
    async def request(self, url, extra="", method="GET", path=None):
        parts = urlsplit(url)
        reader, writer = await asyncio.open_connection(parts.hostname, parts.port)
        writer.write(f"{method} {path or parts.path} HTTP/1.1\r\n{extra}\r\n".encode())
        head, _, body = (await reader.read()).partition(b"\r\n\r\n")
        writer.close()
        return head.decode().split("\r\n")[0].split(" ")[1], head.decode(), body

    async def test_ranges_and_access(self):
        with tempfile.TemporaryDirectory() as temp:
            song = Path(temp) / "song.m4a"
            data = bytes(range(256)) * 1000
            song.write_bytes(data)
            plugin = Plugin()
            url = (await plugin.get_audio_stream_url(str(song)))["url"]
            try:
                status, head, body = await self.request(url)
                self.assertEqual((status, body), ("200", data))
                self.assertIn("audio/mp4", head)
                self.assertIn("Access-Control-Allow-Origin: *", head)
                for header, expected in (("bytes=10-19", data[10:20]), ("bytes=255990-", data[255990:]), ("bytes=-5", data[-5:])):
                    status, _, body = await self.request(url, f"Range: {header}\r\n")
                    self.assertEqual((status, body), ("206", expected))
                self.assertEqual((await self.request(url, "Range: bytes=999999-\r\n"))[0], "416")
                self.assertEqual((await self.request(url, path="/wrong/token"))[0], "404")
                self.assertEqual((await self.request(url, path=str(song)))[0], "404")
                with self.assertRaises(ValueError):
                    other = Path(temp) / "notes.txt"
                    other.write_text("x")
                    await plugin.get_audio_stream_url(str(other))
            finally:
                await plugin._unload()


if __name__ == "__main__":
    unittest.main()
