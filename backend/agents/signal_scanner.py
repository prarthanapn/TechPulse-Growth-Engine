import requests
import asyncio

class SignalScanner:
    def fetch_hacker_news_top(self, limit=5):
        try:
            url = "https://hacker-news.firebaseio.com/v0/topstories.json"
            response = requests.get(url, timeout=10)
            if response.status_code != 200:
                return []
            
            story_ids = response.json()[:limit]
            stories = []
            for sid in story_ids:
                s_url = f"https://hacker-news.firebaseio.com/v0/item/{sid}.json"
                s_resp = requests.get(s_url, timeout=10)
                if s_resp.status_code == 200:
                    data = s_resp.json()
                    title = data.get("title", "")
                    text = data.get("text", title)
                    stories.append({
                        "title": title,
                        "content": text,
                        "url": data.get("url", ""),
                        "source": "hacker_news"
                    })
            return stories
        except Exception:
            return []

    def fetch_rss_placeholder(self):
        return [
            {
                "title": "Placeholder RSS feed item",
                "content": "A detailed discussion on AI trends...",
                "url": "http://example.com/rss1",
                "source": "rss_placeholder"
            }
        ]

    async def scan_all(self):
        loop = asyncio.get_event_loop()
        hn_stories = await loop.run_in_executor(None, self.fetch_hacker_news_top)
        rss_stories = await loop.run_in_executor(None, self.fetch_rss_placeholder)
        return hn_stories + rss_stories

signal_scanner = SignalScanner()
