from hotaru_sdk import Cog, Context, command


class Notes(Cog):
    @command()
    async def memo(self, ctx: Context, *, text: str = ""):
        key = f"notes:{ctx.chat_id}"
        if text:
            ctx.state.set(key, text[:200])
        await ctx.reply(ctx.state.get(key, "Empty"), parse_mode=None)
