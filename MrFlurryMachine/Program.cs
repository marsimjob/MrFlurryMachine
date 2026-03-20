using MrFlurryMachine;

IMrFlurry iceCream  = new SoftIce();

iceCream = new OreoDecorator(iceCream);

Console.WriteLine(iceCream.Describe());

iceCream = new MarabouDecorator(iceCream);

Console.WriteLine(iceCream.Describe());
Console.ReadLine();