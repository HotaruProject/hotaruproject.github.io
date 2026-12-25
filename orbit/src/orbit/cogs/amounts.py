from hotaru_sdk import Cog, Context, command


class Amounts(Cog):
    @command()
    async def amount(self, ctx: Context, value: int):
        result = str(value)
        if ctx.ext.has("lab.pretty"):
            result = await ctx.ext.call("lab.pretty", "format", result)
        await ctx.reply(result, parse_mode=None)
