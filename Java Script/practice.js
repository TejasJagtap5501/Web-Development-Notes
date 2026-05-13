let h1=document.querySelector("h1");
function same(color , delay , next)
{
    setTimeout(()=>
    {
        h1.style.color=color;
        next();
    },delay)
};
same("red",1000,()=>
{
    same("pink",1000,()=>
    {
        same("yellow",1000,()=>
        {
            same("orange",1000,);
        })
    })
})