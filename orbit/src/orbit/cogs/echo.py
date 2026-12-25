from hotaru_sdk import ArgumentError, Cog, Context, command, error


class Echo(Cog):
    @command()
    async def repeat(self, ctx: Context, count: int, *, text: str):
        if not 1 <= count <= 3 or len(text) > 100:
            await ctx.reply("Use 1–3 repeats and up to 100 characters")
            return
        await ctx.reply(" / ".join([text] * count), parse_mode=None)

    @error()
    async def on_error(self, ctx: Context, exc: Exception):
        if isinstance(exc, ArgumentError):
            await ctx.reply("Try .repeat 2 hello")
            return
        raise exc
